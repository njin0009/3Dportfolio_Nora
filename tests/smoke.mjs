import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
let browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
})
const errors = []
const app = process.env.APP || 'http://localhost:4173/'
async function check(lite) {
  let page = await browser.newPage({
    viewport: lite ? { width: 375, height: 750 } : { width: 1280, height: 800 },
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  page.setDefaultTimeout(20000)
  if (lite)
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null
    })
  await page.goto(app)
  const click = async (selector) => page.locator(selector).first().click()
  const title = async (text) =>
    page.getByRole('button', { name: text, exact: true }).first().click()
  const ready = async () => page.waitForSelector(lite ? '.flat' : 'canvas[data-ready]')
  const snap = async (f) =>
    page.screenshot({ path: 'test-results/' + (lite ? 'lite' : 'web') + f + '.jpg', quality: 88 })
  await ready()
  await page.waitForTimeout(800)
  await snap('home')
  if (!lite) {
    await page.evaluate(() => {
      window.originalCanvas = document.querySelector('.island canvas')
      window.lostContext = false
      window.originalCanvas.addEventListener('webglcontextlost', () => {
        window.lostContext = true
      })
    })
    await page.mouse.move(850, 480)
    await page.mouse.down()
    await page.mouse.move(960, 480, { steps: 6 })
    await page.mouse.up()
    await page.waitForTimeout(700)
    await snap('rotated')
    await title('Enable sound')
    await title('Mute sound')
  }
  assert.equal(await page.locator('.growth-card,.collect,.rewards').count(), 0)
  await title('Start journey')
  await ready()
  await click('.choices button')
  await title('Enter the story')
  await page.waitForSelector('dialog[open]')
  await page.waitForTimeout(400)
  await snap('story')
  await page.keyboard.press('Escape')
  await click('.revealed .glass')
  await ready()
  await page.waitForTimeout(800)
  await snap('discovery')
  await page.keyboard.press('ArrowLeft')
  await ready()
  for (let i = 1; i < 6; i++) {
    console.log(lite ? 'lite' : '3d', i, await page.locator('h1').innerText())
    await ready()
    if (lite) {
      await page.locator('.flat img.incoming').evaluate((img) => img.decode())
    } else {
      await page.waitForSelector('canvas[data-stage="' + i + '"]')
    }
    await page.locator('.choices button').first().click()
    await page.waitForSelector('.answer')
    if (i < 5) await click('.stepper .round:last-child')
  }
  await title('Get in touch')
  assert.equal(await page.locator('#email').innerText(), 'nuojin01@gmail.com')
  await title('Close')
  await page.keyboard.press('m')
  await page.waitForTimeout(400)
  await snap('map')
  await click('.tiles button')
  if (lite) await title('Navigation')
  await title('Projects')
  for (let i = 0; i < 5; i++) {
    await page.locator('.projectList button').nth(i).click()
    if (i === 0) {
      await page.waitForTimeout(400)
      await snap('project')
    }
    await click('.back')
  }
  await title('Close')
  if (lite) await title('Navigation')
  await title('About')
  await title('Send a signal')
  await title('Close')
  for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowRight')
  await page.waitForSelector('.level2')
  if (!lite) {
    await page.waitForSelector('canvas[data-stage="2"]')
    assert.equal(
      await page.evaluate(
        () => window.originalCanvas === document.querySelector('canvas') && !window.lostContext,
      ),
      true,
    )
  }
  assert.match(await page.locator('.location').innerText(), /Listening to students/)
  await page.locator('.universe-back').click()
  await page.waitForSelector('.level1')
  await page.close()
}
try {
  await check(true)
  await check(false)
  assert.deepEqual(errors, [])
  console.log('All checks passed')
} finally {
  console.log(errors)
  await browser.close()
}
