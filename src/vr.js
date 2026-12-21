import * as T from 'three'

import { order, section, parts, wing, number } from './course'
import { vec, texture, mesh, orb } from './art'

// Draw the same lesson model on a physical, controller-selectable surface in XR.
export function setupVR(
  { renderer, rig, reset, setXRStep, pointXR },
  model,
  step,
  popup,
  enterVR = () => {},
) {
  const xr = renderer.xr,
    button = document.querySelector('#vr')
  let menu = -1
  let board,
    map,
    ctx,
    targets = [],
    hover = -1,
    current
  const W = 1280,
    H = 1240
  const raycaster = new T.Raycaster()
  function draw(data) {
    if (!board) return
    if (current?.id !== data.id) menu = -1
    current = data
    const c = ctx
    targets = []
    const font = (size, weight = 460) =>
      (c.font = weight + ' ' + size + 'px "Inter Variable",sans-serif')
    const text = (s, x, y, color = '#fafafa') => {
      c.fillStyle = color
      c.fillText(s, x, y)
    }
    function para(str, y, size = 42) {
      font(size)
      let line = ''
      for (let word of str.split(' ')) {
        if (c.measureText(line + ' ' + word).width > W - 126) {
          text(line, 62, y, '#d8e6f4')
          y += size * 1.34
          line = ''
        }
        line += (line ? ' ' : '') + word
      }
      text(line, 62, y, '#d8e6f4')
      return y + size * 1.34
    }
    function key(a, x, y, w) {
      const on = targets.length === hover || a.active || a.primary
      c.beginPath()
      c.roundRect(x, y, w, 88, 25)
      c.fillStyle = targets.length === hover ? '#ffb476' : on ? '#ff8147' : '#24394f'
      c.fill()
      font(36, 570)
      text(a.text, x + (w - c.measureText(a.text).width) / 2, y + 56, on ? '#06111a' : '#ffffff')
      targets.push({ x, y, w, run: a.run })
    }
    function row(list, y) {
      let x = 62
      for (const a of list) {
        font(36, 570)
        let w = Math.ceil(c.measureText(a.text).width) + 54
        if (x + w > W - 40) {
          x = 62
          y += 100
        }
        key(a, x, y, w)
        x += w + 18
      }
      return y + (list.length ? 105 : 0)
    }
    c.clearRect(0, 0, W, H)
    c.fillStyle = '#08111cf7'
    c.beginPath()
    c.roundRect(0, 0, W, H, 56)
    c.fill()
    if (menu >= 0) {
      font(42, 560)
      text('Part ' + (menu + 1) + '   /   ' + parts[menu], 62, 85, '#ff884a')
      for (let i = 0; i < 8; i++) {
        const pos = menu * 8 + i + 1,
          id = order[pos]
        key(
          {
            text: section(id),
            active: id === data.id,
            run: () => {
              menu = -1
              step(pos - number(data.id))
            },
          },
          62,
          130 + i * 106,
          1156,
        )
      }
      key(
        {
          text: '← Part',
          run: () => {
            menu = (menu + 3) % 4
            draw(current)
          },
        },
        62,
        1040,
        270,
      )
      key(
        {
          text: 'Part →',
          run: () => {
            menu = (menu + 1) % 4
            draw(current)
          },
        },
        350,
        1040,
        270,
      )
      key(
        {
          text: 'Close',
          run: () => {
            menu = -1
            draw(current)
          },
        },
        900,
        1040,
        300,
      )
      map.needsUpdate = true
      return
    }
    font(32, 600)
    text(data.section || 'QUANTUM MUSEUM     /     ATRIUM', 62, 73, '#ff884a')
    if (data.resume) {
      font(32)
      text(data.resume, 62, 860, '#9dddff')
    }
    if (data.progress) text(data.progress, 963, 73, '#a8c2db')
    font(68, 560)
    if (c.measureText(data.title).width > 1150)
      font(Math.floor((68 * 1150) / c.measureText(data.title).width), 560)
    text(data.title, 62, 171)
    let y = 251
    for (const paragraph of data.body.split('\n'))
      y = para(paragraph, y, data.body.length > 365 ? 34 : data.body.length > 270 ? 37 : 42) + 12
    if (data.comparison)
      for (const [name, odds] of data.comparison) {
        font(36, 550)
        text(name, 62, y + 26, '#d7e5ef')
        text(odds, 755, y + 26, '#9dddff')
        y += 60
      }
    if (!data.id)
      y =
        para(
          'Aim at a button and squeeze the trigger. The arrows below teleport you between exhibits.',
          y + 30,
        ) + 30
    if (data.dots) {
      data.dots.forEach((value, i) => {
        c.beginPath()
        c.arc(76 + (i % 25) * 42, y + 10 + Math.floor(i / 25) * 31, 10, 0, Math.PI * 2)
        c.fillStyle = value ? '#ff8147' : '#9dddff'
        c.fill()
      })
      y += 140
    }

    y = row(data.actions, y)
    font(38, 550)
    if (data.readout)
      for (let msg of data.readout.split('\n')) {
        text(msg, 62, y + 35, '#9dddff')
        y += 50
      }
    if (data.explain) para(data.explain, y + 50, 37)
    row(data.controls, 940)
    key({ text: '← Chapter', run: () => step(-1) }, 62, 1090, 285)
    key({ text: 'Chapter →', run: () => step(1) }, 366, 1090, 285)
    key(
      {
        text: 'Contents',
        run: () => {
          menu = wing(data.id)
          draw(current)
        },
      },
      672,
      1090,
      245,
    )
    key({ text: 'Exit VR', run: () => xr.getSession()?.end() }, 937, 1090, 280)
    map.needsUpdate = true
  }
  function aim(ctrl, select = false) {
    raycaster.setFromXRController(ctrl)
    const hit = raycaster.intersectObject(board, false)[0]
    ctrl.children[0].scale.z = hit ? hit.distance : 4
    ctrl.children[1].visible = !!hit
    if (!hit) {
      pointXR?.(raycaster.ray, select)
      return -1
    }
    ctrl.children[1].position.z = -hit.distance + 0.012
    let x = hit.uv.x * W,
      y = (1 - hit.uv.y) * H
    return targets.findIndex((k) => x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + 88)
  }
  function init() {
    map = texture(W, H, (c) => (ctx = c))
    map.anisotropy = 4
    board = mesh(
      rig,
      new T.PlaneGeometry(1.98, (1.98 * H) / W),
      new T.MeshBasicMaterial({ map, transparent: true, fog: false }),
      -1.6,
      1.53,
      -1.93,
    )
    board.rotation.y = 0.69
    const controllers = [0, 1].map((i) => {
      const ctrl = xr.getController(i)
      rig.add(ctrl)
      const geo = new T.BufferGeometry().setFromPoints([vec(), vec(0, 0, -1)])
      ctrl.add(
        new T.Line(geo, new T.LineBasicMaterial({ color: 0xbadfff, transparent: true, opacity: 0.65 })),
      )
      orb(ctrl, 0.013, 0xff8844)
      ctrl.addEventListener('select', () => {
        if (board.visible) targets[aim(ctrl, true)]?.run()
      })
      ctrl.addEventListener('squeezestart', () => step(1))
      return ctrl
    })
    setXRStep(() => {
      let k = -1
      for (const ctrl of controllers) if (ctrl.visible) k = Math.max(k, aim(ctrl))
      if (hover !== k) {
        hover = k
        draw(current)
      }
    })
    xr.addEventListener('sessionend', () => {
      board.visible = false
      controllers.forEach((c) => (c.visible = false))
      reset()
      button.disabled = false
    })
  }
  let supported
  navigator.xr
    ?.isSessionSupported('immersive-vr')
    .then((ok) => (supported = ok))
    .catch(() => (supported = false))
  button.onclick = async () => {
    const help =
      '<p>Open the museum in a WebXR-capable headset browser, with controllers connected. Use a public or trusted HTTPS address. On the same device, localhost also works.</p><p>Desktop and mobile tours work without a headset.</p>'
    if (!window.isSecureContext || !navigator.xr || supported === false)
      return popup('Headset setup', help)
    button.disabled = true
    try {
      const session = await navigator.xr.requestSession('immersive-vr', {
        requiredFeatures: ['local-floor'],
      })
      try {
        if (!board) init()
        await xr.setSession(session)
        menu = -1
        enterVR()
        board.visible = true
        reset()
        draw(model())
      } catch (e) {
        await session.end()
        throw e
      }
    } catch (e) {
      button.disabled = false
      popup('VR session unavailable', help + '<p>' + e.name + '</p>')
    }
  }
  return {
    draw: (d) => {
      if (xr.isPresenting) draw(d)
    },
  }
}
