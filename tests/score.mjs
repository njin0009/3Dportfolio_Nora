import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    // Observe the signal sent to the audio output while rendering in fallback mode.
    HTMLCanvasElement.prototype.getContext = () => null
    const connect = AudioNode.prototype.connect
    AudioNode.prototype.connect = function (dest, ...args) {
      if (dest === this.context.destination) {
        const meter = this.context.createAnalyser()
        connect.call(this, meter)
        window.meter = meter
      }
      return connect.call(this, dest, ...args)
    }
  })
  await page.goto(process.env.APP || 'http://localhost:4173/')
  await page.waitForSelector('.flat')
  assert.equal(await page.evaluate(() => !!window.meter), false)
  await page.locator('.soundToggle').click()
  for (let level = 0; level < 6; level++) {
    await page.waitForSelector('.flat img.incoming')
    await page.evaluate(() => document.querySelector('.flat img.incoming').decode())
    const result = await page.evaluate(async () => {
      const meter = window.meter,
        samples = new Float32Array(meter.fftSize)
      let peak = 0,
        total = 0
      for (let n = 0; n < 30; n++) {
        await new Promise((resolve) => setTimeout(resolve, 50))
        meter.getFloatTimeDomainData(samples)
        for (const s of samples) {
          peak = Math.max(peak, Math.abs(s))
          total += s * s
        }
      }
      return { state: meter.context.state, peak, rms: Math.sqrt(total / (30 * samples.length)) }
    })
    console.log(level, result)
    assert.equal(result.state, 'running')
    assert(result.rms > 0.001 && result.peak < 0.98)
    if (level === 3) assert.equal(await page.locator('.starmap circle').count(), 238)
    if (level === 0) {
      await page.locator('.actions .primary').click()
      continue
    }
    await page.locator('.choices button').first().click()
    const a = await page.locator('.answer').innerText()
    await page.locator('.again').click()
    await page.locator('.choices button').last().click()
    assert.notEqual(a, await page.locator('.answer').innerText())
    await page.locator('.revealed .primary').click()
    await page.waitForSelector('.story .bridge')
    if (level !== 5) await page.locator('.story .bridge + .primary').click()
    else await page.keyboard.press('Escape')
  }
  await page.locator('.soundToggle').click()
  await page.waitForFunction(() => window.meter.context.state === 'suspended')
  assert.deepEqual(errors, [])
  console.log('Audio output, mute and both paths in all chapters passed.')
} finally {
  await browser.close()
}
