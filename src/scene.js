import * as T from 'three'
import { titles } from './lessons'
import { buildHall } from './hall'
import { vec, group, TAU } from './art'

export function createScene(getState, visit) {
  const canvas = document.querySelector('#world')
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.xr.enabled = true
  renderer.xr.setReferenceSpaceType('local-floor')
  const scene = new T.Scene(),
    rig = group(scene)
  const camera = new T.PerspectiveCamera(51, 1, 0.04, 70)
  rig.add(camera)
  let paint = buildHall(scene),
    yaw = 0,
    pitch = 0,
    free = false,
    anchor = 0
  const xr = renderer.xr,
    keys = new Set()
  const resize = () => {
    if (xr.isPresenting) return
    let w = innerWidth,
      h = innerHeight,
      portrait = matchMedia('(max-width:740px),(max-aspect-ratio:9/10)').matches && !(w > h && h <= 540)
    camera.clearViewOffset()
    camera.aspect = w / h
    camera.fov = portrait
      ? Math.max(76, (2 * Math.atan((0.385 * h) / w) * 180) / Math.PI)
      : Math.max(51, (2 * Math.atan((0.59 * h) / w) * 180) / Math.PI)
    if (!free)
      camera.setViewOffset(
        w,
        h,
        portrait ? 0 : -w * (w / h < 1.38 ? 0.196 : 0.172),
        portrait ? h * (getState().id ? 0.245 : 0.217) : -h * 0.014,
        w,
        h,
      )
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8, Math.sqrt(3300000 / (w * h))))
    renderer.setSize(w, h, false)
  }
  window.addEventListener('resize', resize)
  let nearby = -1
  const prompt = document.querySelector('#reset')
  function approach(id) {
    if (nearby === id) return
    nearby = id
    prompt.innerHTML =
      nearby < 0 ? 'Recenter view <kbd>R</kbd>' : 'Explore ' + titles[id] + ' <kbd>E</kbd>'
  }
  function reset() {
    approach(-1)
    free = false
    keys.clear()
    yaw = pitch = 0
    document.body.classList.remove('free')
    anchor = (-getState().id * TAU) / 9
    rig.position.set(-Math.sin(anchor) * 8.55, 0, 15 - Math.cos(anchor) * 8.55)
    rig.rotation.y = anchor
    camera.rotation.set(0, 0, 0)
    camera.position.set(0, xr.isPresenting ? 0 : 1.75, 0)
    resize()
  }
  function roam() {
    if (free) return
    free = true
    document.body.classList.add('free')
    yaw = anchor
    resize()
  }
  let drag
  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onlostpointercapture = () => (drag = null)
  canvas.onpointermove = (e) => {
    if (!drag) return
    let dx = e.clientX - drag[0],
      dy = e.clientY - drag[1]
    if (!free && Math.abs(dx) + Math.abs(dy) < 5) return
    roam()
    yaw += dx * 0.004
    pitch = T.MathUtils.clamp(pitch + dy * 0.004, -1.3, 1.3)
    drag = [e.clientX, e.clientY]
  }
  window.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || xr.isPresenting || e.ctrlKey || e.metaKey || e.altKey)
      return
    if (e.code === 'KeyE' && nearby >= 0) visit(nearby - getState().id)
    if (e.code === 'KeyR' || e.key === 'Escape') reset()
    if (['KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code)) {
      roam()
      keys.add(e.code)
    }
    if (e.key === 'ArrowRight') visit(1)
    if (e.key === 'ArrowLeft') visit(-1)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('blur', () => keys.clear())
  prompt.onclick = () => (nearby < 0 ? reset() : visit(nearby - getState().id))
  let last = 0,
    time = 0
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let xrStep = () => {}
  renderer.setAnimationLoop((ms) => {
    const dt = Math.min(0.06, (ms - last) / 1000)
    last = ms
    if (!still) time += dt
    if (xr.isPresenting) xrStep()
    else if (free) {
      rig.rotation.y = yaw
      camera.rotation.x = pitch
      const dir = vec(+keys.has('KeyD') - keys.has('KeyA'), 0, +keys.has('KeyS') - keys.has('KeyW'))
        .normalize()
        .multiplyScalar(dt * 3.1)
      dir.applyQuaternion(rig.quaternion)
      const pos = rig.position.clone().add(dir)
      let r = Math.hypot(pos.x, pos.z - 15)
      let bay = Math.round((Math.atan2(pos.x, 15 - pos.z) * 9) / TAU),
        a = (bay * TAU) / 9
      const dist = Math.hypot(pos.x - 15 * Math.sin(a), pos.z - 15 + 15 * Math.cos(a))
      if (r > 2.2 && r < 15.15 && dist > 2.6) rig.position.copy(pos)
      approach(dist < 7.4 && (bay + 9) % 9 !== getState().id ? (bay + 9) % 9 : -1)
    }
    const s = getState()
    paint(time, s.id, s, free || xr.isPresenting)
    renderer.render(scene, camera)
  })
  reset()
  return { renderer, rig, reset, setXRStep: (fn) => (xrStep = fn) }
}
