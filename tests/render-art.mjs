// Run against Vite after changing the models or sky illustrations.
import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
})
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const url = new URL('/tests/art.html', process.env.APP || 'http://127.0.0.1:5173/')
  for (const [prefix, width, height] of [
    ['sky-', 1728, 1080],
    ['sky-mobile-', 820, 1728],
    ['stage-', 896, 808],
  ]) {
    const models = prefix === 'stage-'
    await page.setViewportSize({ width, height })
    await page.goto(url.href + (models ? '?models' : ''))
    await page.waitForFunction(() => !!window.show)
    for (let i = 0; i < 6; i++) {
      await page.evaluate((i) => window.show(i), i)
      await page.waitForSelector(models ? 'canvas[data-stage="' + i + '"]' : '.sky' + i + '.active')
      const png = await page.screenshot({ omitBackground: true })
      const data = await page.evaluate(async (bytes) => {
        const img = new Image()
        img.src = 'data:image/png;base64,' + bytes
        await img.decode()
        const output = document.createElement('canvas')
        output.width = img.width
        output.height = img.height
        output.getContext('2d').drawImage(img, 0, 0)
        return output.toDataURL('image/webp', 0.95).split(',')[1]
      }, png.toString('base64'))
      await writeFile('public/images/' + prefix + i + '.webp', Buffer.from(data, 'base64'))
    }
  }
} finally {
  await browser.close()
}
