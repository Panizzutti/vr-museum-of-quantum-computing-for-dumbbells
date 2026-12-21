import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('.qa', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(process.env.MUSEUM_URL || 'http://127.0.0.1:4173/')
  assert.equal(await page.title(), 'VR Museum of Quantum Computing for Dumbbells')
  await page.waitForSelector('.primary')
  const snap = async (name) => {
    await page.waitForTimeout(500)
    await page.screenshot({ path: '.qa/' + name + '.jpg', quality: 90, timeout: 60000 })
  }
  const click = (selector) => page.locator(selector).first().click({ timeout: 30000 })
  for (let [width, height] of [
    [1440, 900],
    [393, 852],
  ]) {
    await page.setViewportSize({ width, height })
    await page.waitForTimeout(800)
    await snap(width)
    await click('.primary')
    for (let i = 1; i <= 8; i++) {
      if (i === 1) {
        await snap(width + '-intro')
        await page.evaluate(() => {
          for (let n = 0; n < 6; n++) document.querySelector('.actions .primary').click()
        })
        assert.equal(await page.locator('.trials i').count(), 100)
        await snap(width + '-trials')
        await page.evaluate(() => {
          for (let n = 0; n < 4; n++) document.querySelector('.actions .primary').click()
        })
        assert.match(await page.locator('.comparison b').first().textContent(), /100 zeros/)
        await snap(width + '-compare')
        await page.evaluate(() => document.querySelector('.row button:nth-child(2)').click())
        assert.match(await page.locator('.readout').textContent(), /left or right/)
      }
      const result = await page.evaluate(() => {
        const p = document.querySelector('main'),
          overflow = []
        function check() {
          if (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)
            overflow.push([
              p.querySelector('h2').textContent,
              p.scrollHeight - p.clientHeight,
              p.scrollWidth - p.clientWidth,
            ])
        }
        const press = () => p.querySelector('.actions .primary').click()
        for (let n = 0; n < 12 && p.querySelector('.progress'); n++) {
          check()
          press()
        }
        check()
        return overflow
      })
      console.log(width, i, 'overflow', result)
      assert.deepEqual(result, [])
      assert.equal(await page.locator('h2').first().textContent(), 'Your turn')
      if (i === 1) await snap(width + '-question')
      await page.evaluate(() => {
        const p = document.querySelector('main')
        p.querySelector('.row button').click()
        if (p.querySelector('.actions .primary').textContent.includes('Try again'))
          p.querySelector('.row button:last-child').click()
        p.querySelector('.actions .primary').click()
      })
    }
  }
  await click('#map')
  await click('[data-room="5"]')
  await page.keyboard.press('w')
  await page.locator('body.free').waitFor({ state: 'attached' })
  await page.keyboard.press('r')
  await click('#vr')
  await page.waitForSelector('dialog[open]')
  await page.keyboard.press('Escape')
  await click('#brand')
  assert.deepEqual(errors, [])
  console.log('All rooms passed')
} finally {
  await browser.close()
}
