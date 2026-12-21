import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
await mkdir('.qa', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 720, height: 760 } })
  await page.route('**/xr-test', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<link rel="stylesheet" href="/src/style.css"><button id="vr">Start</button>`,
    }),
  )
  await page.goto('http://127.0.0.1:5173/xr-test')
  const result = await page.evaluate(async () => {
    const { setupVR } = await import('/src/vr.js')
    const { tour, enter } = await import('/src/tour.js')
    const { group, vec } = await import('/src/art.js')
    await document.fonts.load('500 42px "Inter Variable"')
    const rig = group({ add() {} })
    const controllers = [group(rig), group(rig)]
    let sessionEnd,
      render,
      entered = false
    const session = {
      end() {
        sessionEnd()
      },
    }
    const xr = {
      getController: (i) => controllers[i],
      setSession() {
        this.isPresenting = true
      },
      getSession() {
        return session
      },
      addEventListener(_, fn) {
        sessionEnd = fn
      },
    }
    Object.defineProperty(navigator, 'xr', {
      value: { isSessionSupported: async () => true, requestSession: async () => session },
    })
    const { order, number } = await import('/src/course.js')
    let state = enter(0)
    const model = () => tour(state, step)
    function step(n) {
      state = enter(order[number(state.id) + n])
      ui.draw(model())
    }
    const ui = setupVR(
      {
        renderer: { xr },
        rig,
        reset() {
          entered = true
        },
        setXRStep: (f) => (render = f),
      },
      model,
      step,
      () => {
        throw Error('session error')
      },
    )
    await document.querySelector('#vr').onclick()
    const board = rig.children.find((x) => x.isMesh)
    const canvas = board.material.map.image
    canvas.style.width = '700px'
    document.body.append(canvas)
    const c = canvas.getContext('2d')
    const write = c.fillText.bind(c)
    const errors = []
    c.fillText = (str, x, y, ...args) => {
      if (x + c.measureText(str).width > 1275 || y > 1239 || (y > 936 && y < 990))
        errors.push([state.id, str, x, y])
      write(str, x, y, ...args)
    }
    const select = (x, y) => {
      const ctrl = controllers[0]
      rig.updateMatrixWorld(true)
      const point = board.localToWorld(
        vec((x / 1280 - 0.5) * 1.98, ((0.5 - y / 1240) * 1.98 * 1240) / 1280, 0),
      )
      ctrl.position.set(0, 1.3, 0)
      ctrl.quaternion.setFromUnitVectors(vec(0, 0, -1), point.sub(ctrl.position).normalize())
      rig.updateMatrixWorld(true)
      render()
      ctrl.dispatchEvent({ type: 'select' })
    }
    select(500, 1120)
    const id = state.id
    select(144, 980)
    let after = state.page
    for (let i = 1; i <= 32; i++) {
      state = enter(i)
      for (let k = 0; k < 12 && !state.quiz; k++) {
        ui.draw(model())
        model()
          .controls.find((b) => b.primary)
          .run()
      }
      for (const a of model().actions) {
        a.run()
        ui.draw(model())
      }
    }
    select(770, 1120)
    select(464, 1070)
    select(327, 175)
    if (state.id !== 1) throw Error('VR part navigation')
    state = enter(1)
    for (let k = 0; k < 10; k++)
      model()
        .controls.find((b) => b.primary)
        .run()
    ui.draw(model())
    select(1065, 1120)
    const { exhibit } = await import('/src/exhibits.js')
    const { settings } = await import('/src/experiments.js')
    for (let id = 9; id <= 32; id++) {
      const groupRoot = group({ add() {} })
      const tick = exhibit(id, groupRoot)
      const sample = enter(id)
      for (let v = 0; v < settings[id].length; v++) {
        sample.v = v
        tick(0.5, sample)
        groupRoot.updateMatrixWorld(true)
        groupRoot.traverse((o) => {
          if (
            o.matrixWorld.elements.some((a) => !Number.isFinite(a)) ||
            o.geometry?.attributes.position.array.some((a) => !Number.isFinite(a))
          )
            errors.push([id, v, o.type, o.geometry?.type])
        })
      }
    }
    return { entered, id, after, exited: !board.visible, errors }
  })
  console.log(result)
  await page.screenshot({ path: '.qa/vr.jpg' })
  assert.equal(result.id, 1)
  assert.equal(result.after, 1)
  assert.ok(result.entered && result.exited)
  assert.deepEqual(result.errors, [])
} finally {
  await browser.close()
}
