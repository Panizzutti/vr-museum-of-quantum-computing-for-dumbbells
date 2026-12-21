import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('.qa', { recursive: true })
const url = process.env.MUSEUM_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
})
try {
  for (const width of [1440, 393]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 393 ? 852 : 900 },
      hasTouch: width === 393,
    })
    const errors = []
    page.on('pageerror', (e) => {
      errors.push(e.message)
      console.error(e)
    })
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    const snap = async (name) => {
      if (process.env.SKIP_SCREENSHOTS) return
      await page.waitForTimeout(300)
      await page.screenshot({ path: '.qa/' + width + name + '.jpg', quality: 90, timeout: 60000 })
    }
    const click = (selector) =>
      page.evaluate((sel) => {
        const target = document.querySelector(sel)
        if (!target) throw Error(sel)
        target.click()
      }, selector)
    const text = (sel) => page.locator(sel).first().textContent()
    const ready = async () => {
      await page.waitForFunction(
        () =>
          !!document.querySelector('#world').getContext('webgl2') &&
          !!document.querySelector('#world').getAttribute('data-engine'),
        null,
        { timeout: 60000 },
      )
      assert.equal(await page.title(), 'VR Museum of Quantum Computing for Dumbbells')
    }
    await page.goto(url, { timeout: 60000 })
    await ready()
    await snap('')
    assert.equal(await page.getByText('Read the book').count(), 0)
    await click('#browse')
    await click('[data-room="1"]')
    await snap('-start')
    const size = await page.evaluate(() => ({
      font: parseFloat(getComputedStyle(document.querySelector('main p')).fontSize),
      column: document.querySelector('#study').offsetWidth,
    }))
    assert.ok(size.column >= width * 0.6 && size.font >= (width > 740 ? 20 : 18))
    assert.equal(await page.locator('#guided').getAttribute('aria-pressed'), 'true')
    await click('#reader')
    await page.waitForSelector('article')
    await snap('-reading')
    await click('[data-star="2"]')
    await click('#larger')
    await click('[data-jump="2"]')
    assert.ok(
      (await page
        .locator('main p')
        .first()
        .evaluate((p) => parseFloat(getComputedStyle(p).fontSize))) >= (width > 740 ? 23 : 20),
    )
    await click('#smaller')
    await click('#star')
    await click('#star')
    assert.equal(await page.locator('#star').getAttribute('aria-pressed'), 'true')
    await click('#brand')
    assert.equal(await text('.primary'), 'Resume ')
    await click('.primary')
    assert.match(await text('.progress'), /Step 3 /)
    await page.evaluate(() => {
      for (let i = 0; i < 4; i++) document.querySelector('.actions .primary').click()
    })
    assert.equal(await page.locator('.trials i').count(), 100)
    await snap('-counts')
    const before = await text('.readout')
    const replay = page.locator('.replay')
    await click('.transport button')
    await page.waitForFunction(() => +document.querySelector('.transport input').value >= 3)
    await click('.transport button')
    const count = Number(await replay.locator('input').inputValue())
    assert.ok(count < 100)
    assert.equal(await replay.locator('i.future').count(), 100 - count)
    await replay.locator('input').focus()
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowRight')
    assert.equal(await replay.locator('input').inputValue(), '2')
    const ones = await replay.locator('.n1:not(.future)').count()
    assert.equal(await text('.plot strong'), ones * 50 + '%')
    await page.keyboard.press('End')
    assert.equal(await text('.readout'), before)
    await click('#gallery')
    await snap('-gallery')
    assert.deepEqual(await page.locator('#exhibits button').allTextContents(), [
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
    ])
    await click('#exhibits button:nth-child(3)')
    assert.equal(await text('#gallery b'), '3')
    await click('#gallery')
    await click('#exhibits button:first-child')
    assert.equal(await text('.readout'), before)
    await click('#gallery')
    await click('#approach')
    await page.waitForSelector('body.lesson:not(.free)', { state: 'attached' })
    await page.reload({ timeout: 60000 })
    await ready()
    assert.equal(await text('.readout'), before)
    await click('#reader')
    assert.equal(await text('section[data-page="6"] .readout'), before)
    await click('[data-jump="6"]')
    assert.equal(await text('.readout'), before)
    await click('#map')
    await click('.tabs button:nth-child(4)')
    await page.fill('#find', 'tomography')
    assert.match(await text('.term h3'), /Tomography/)
    await click('.tabs button:first-child')
    await page.fill('#find', 'tomography')
    assert.ok(await page.locator('[data-room="13"]').count())
    await click('.close')
    for (let n = 1; n <= 32; n++) {
      const pos = await text('#position b')
      assert.equal(+pos, n)
      assert.equal(await text('#gallery b'), String(n))
      if (n === 3 || n === 4 || n === 12 || n === 23 || n === 30) await snap('-ch' + n)
      const result = await page.evaluate(() => {
        const p = document.querySelector('main'),
          overflow = []
        const check = () => {
          if (p.scrollWidth > p.clientWidth + 1 || getComputedStyle(p).overflowY !== 'auto')
            overflow.push([
              p.querySelector('h2').textContent,
              p.scrollHeight - p.clientHeight,
              p.scrollWidth - p.clientWidth,
            ])
        }
        if (p.querySelector('.row button.active')) p.querySelector('.row button:last-child').click()
        for (let i = 0; i < 15 && p.querySelector('.progress'); i++) {
          check()
          p.querySelector('.actions .primary').click()
        }
        if (p.querySelector('h2').textContent !== 'Your turn') throw Error('Quiz missing')
        check()
        p.querySelector('.row button').click()
        if (p.querySelector('.actions .primary').textContent.includes('Try again'))
          p.querySelector('.row button:last-child').click()
        check()
        p.querySelector('.actions .primary').click()
        return overflow
      })
      assert.deepEqual(result, [], JSON.stringify({ width, n, result }))
      if (n % 8 === 0) console.log('Passed', width, n)
    }
    await click('#map')
    assert.match(await text('.subtle'), /32 of 32/)
    await snap('-contents')
    await click('.tabs button:nth-child(3)')
    const downloading = page.waitForEvent('download')
    await click('#export')
    const transfer = await downloading
    await page.setInputFiles('#import', await transfer.path())
    await page.locator('#fileStatus button').click({timeout:60000})
    await click('#map')
    assert.match(await text('.subtle'), /32 of 32/)
    await click('[data-room="13"]')
    await click('#reader')
    await click('[data-lab="1"]')
    assert.match(await text('#experiment .readout'), /90/)
    await click('[data-jump="1"]')
    assert.match(await text('.readout'), /90/)
    await click('#map')
    await click('[data-room="5"]')
    assert.match(await text('.eyebrow'), /Shor/)
    await page.keyboard.press('w')
    await page.waitForSelector('body.free', { state: 'attached' })
    await click('#approach')
    await page.waitForSelector('body.lesson:not(.free)', { state: 'attached' })
    if (width === 1440) {
      await page.keyboard.down('w')
      await page.waitForSelector('body.lesson:not(.free)', { state: 'attached', timeout: 45000 })
      await page.keyboard.up('w')
    } else {
      await page.touchscreen.tap(198, 130)
      await page.waitForSelector('#approach.ready')
      await page.tap('#approach')
      await page.waitForSelector('body.lesson:not(.free)', { state: 'attached' })
    }
    await click('#vr')
    await page.waitForSelector('dialog[open]')
    await click('.close')
    await click('#brand')
    assert.deepEqual(errors, [])
    await page.close()
  }
  console.log('All 32 chapters, reading mode, progress and navigation passed')
} finally {
  await browser.close()
}
