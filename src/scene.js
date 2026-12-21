import * as T from 'three'
import { titles } from './lessons'
import { inWing, wing, slot, number } from './course'
import { buildHall } from './hall'
import { vec, group, TAU } from './art'

export function createScene(getState, visit) {
  const canvas = document.querySelector('#world'),
    prompt = document.querySelector('#approach')
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.xr.enabled = true
  renderer.xr.setReferenceSpaceType('local-floor')
  const scene = new T.Scene(),
    rig = group(scene)
  const camera = new T.PerspectiveCamera(51, 1, 0.04, 70)
  rig.add(camera)
  const paint = buildHall(scene),
    xr = renderer.xr,
    keys = new Set(),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let yaw = 0,
    pitch = 0,
    free = false,
    anchor = 0,
    focus = -1,
    flight = null,
    drag = null,
    hover = -1
  const id = () => getState().id
  const trail = document.createElement('div')
  trail.id = 'exhibits'
  trail.setAttribute('role', 'group')
  trail.setAttribute('aria-label', 'Exhibits in this gallery')
  document.body.append(trail)
  const stands = Array.from({ length: 9 }, (_, i) =>
    vec(15 * Math.sin((i * TAU) / 9), 0, 15 - 15 * Math.cos((i * TAU) / 9)),
  )
  function resize() {
    if (xr.isPresenting) return
    const w = innerWidth,
      h = innerHeight,
      portrait = matchMedia('(max-width:740px),(max-aspect-ratio:9/10)').matches && !(w > h && h <= 540)
    camera.clearViewOffset()
    camera.aspect = w / h
    const studying = id() && !free
    // Keep the entire plinth in the open region beside (or above) the text.
    const bounds = document.querySelector('#study').getBoundingClientRect()
    const space = portrait ? bounds.top - 46 : w - bounds.width
    const focal = free
      ? Math.min(h * 0.75, w * 0.94)
      : studying
        ? Math.min(h * 0.98, Math.max(1, space) * (portrait ? 1.47 : 1.04))
        : Math.min(h * (portrait ? 0.64 : 1.05), w / (portrait ? 0.77 : 1.18))
    camera.fov = (2 * Math.atan(h / (2 * focal)) * 180) / Math.PI
    if (!free) {
      const offsetX = portrait ? 0 : studying ? -bounds.width / 2 : -w * (w / h < 1.38 ? 0.196 : 0.172)
      const offsetY = portrait ? (studying ? (h - bounds.top - 46) / 2 : h * 0.217) : -h * 0.014
      camera.setViewOffset(w, h, offsetX, offsetY, w, h)
    }
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8, Math.sqrt(3000000 / (w * h))))
    renderer.setSize(w, h, false)
  }
  window.addEventListener('resize', resize)
  function light(n) {
    if (focus === n) return
    focus = n
    prompt.hidden = !free
    if (!free) return
    prompt.textContent =
      n < 0
        ? 'Look toward a glowing display'
        : (n === id() ? 'Return to ' : n === 0 ? 'Visit ' : 'Open ') +
          (n ? 'Exhibit ' + number(n) + ' · ' : '') +
          titles[n]
    for (const b of trail.children) b.classList.toggle('lit', +b.dataset.id === n)
    prompt.disabled = n < 0
    prompt.classList.toggle('ready', n >= 0)
  }
  function reset() {
    free = false
    keys.clear()
    yaw = pitch = 0
    flight = null
    hover = -1
    drag = null
    prompt.hidden = true
    focus = -1
    document.body.classList.remove('free')
    anchor = (-slot(id()) * TAU) / 9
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
    trail.replaceChildren()
    for (let i = 1; i < stands.length; i++) {
      const target = inWing(wing(id()), i)
      const b = document.createElement('button')
      b.textContent = number(target)
      b.title = number(target) + ' · ' + titles[target]
      b.setAttribute('aria-label', b.title)
      b.dataset.id = target
      if (target === id()) b.setAttribute('aria-current', 'page')
      b.onpointerenter = b.onfocus = () => {
        hover = target
      }
      b.onpointerleave = b.onblur = () => {
        hover = -1
      }
      b.onclick = () => open(target)
      trail.append(b)
    }
    yaw = anchor
    resize()
    focus = -2
    light(id())
  }
  function open(n) {
    if (n === id()) reset()
    else visit(number(n) - number(id()))
  }
  // Visitors can approach by walking, tapping a plinth or aiming a controller.
  function approach(n) {
    if (n < 0) return
    if (
      still ||
      xr.isPresenting ||
      rig.position.distanceTo(stands[slot(n)]) < 5.6 ||
      rig.position.distanceTo(stands[slot(n)]) > 14
    )
      return open(n)
    roam()
    light(n)
    keys.clear()
    prompt.style.setProperty('--near', 1)
    const to = stands[slot(n)],
      from = rig.position.clone()
    const aim = Math.atan2(from.x - to.x, from.z - to.z)
    const delta = Math.atan2(Math.sin(aim - yaw), Math.cos(aim - yaw))
    flight = {
      n,
      from,
      to: to.clone().lerp(from, 5.25 / from.distanceTo(to)),
      yaw,
      delta,
      pitch,
      elapsed: 0,
    }
  }
  prompt.onclick = () => approach(focus)
  function pick(ray) {
    let best = -1,
      dist = Infinity
    for (const [i, p] of stands.entries()) {
      if (!free && !xr.isPresenting && i !== slot(id())) continue
      const center = p.clone().setY(1.95)
      const hit = ray.intersectSphere(new T.Sphere(center, 1.95), vec())
      const sign =
        i &&
        (free || xr.isPresenting) &&
        ray.intersectSphere(new T.Sphere(center.clone().setY(4.55), 0.68), vec())
      const ground = ray.intersectPlane(new T.Plane(vec(0, 1, 0), -0.4), vec())
      if (!hit && !sign && !(ground && ground.distanceTo(p) < 2.57)) continue
      const d = (hit || sign || ground).distanceTo(ray.origin)
      if (d < dist) {
        best = inWing(wing(id()), i)
        dist = d
      }
    }
    return best
  }
  const pointerRay = new T.Raycaster()
  function pointer(e) {
    camera.updateMatrixWorld()
    pointerRay.setFromCamera(
      { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 },
      camera,
    )
    return pick(pointerRay.ray)
  }
  canvas.onpointerdown = (e) => {
    flight = null
    drag = { x: e.clientX, y: e.clientY, moved: false }
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onlostpointercapture = () => (drag = null)
  canvas.onpointerleave = () => (hover = -1)
  canvas.onpointerup = (e) => {
    if (drag && !drag.moved) {
      const target = pointer(e)
      if (free) approach(target >= 0 ? target : focus)
      else if (target >= 0) roam()
    }
    drag = null
  }
  canvas.onpointermove = (e) => {
    if (!drag) {
      hover = pointer(e)
      canvas.style.cursor = hover >= 0 ? 'pointer' : 'grab'
      return
    }
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return
    roam()
    hover = -1
    yaw += dx * 0.0045
    pitch = T.MathUtils.clamp(pitch + dy * 0.004, -1, 1)
    drag = { x: e.clientX, y: e.clientY, moved: true }
  }
  window.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || xr.isPresenting || e.ctrlKey || e.metaKey || e.altKey)
      return
    if (e.target.matches?.('input,textarea,select')) return
    if (e.key === 'Escape') reset()
    if (['KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code)) {
      if (e.repeat && !free) return
      flight = null
      hover = -1
      roam()
      keys.add(e.code)
    }
    if (e.key === 'ArrowRight') visit(1)
    if (e.key === 'ArrowLeft') visit(-1)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('blur', () => keys.clear())
  let last = 0,
    time = 0,
    xrStep = () => {},
    xrFocus = -1
  function move(dt) {
    if (flight) {
      const f = flight
      f.elapsed += dt
      const u = T.MathUtils.smoothstep(f.elapsed, 0, 0.62)
      rig.position.lerpVectors(f.from, f.to, u)
      yaw = f.yaw + f.delta * u
      pitch = f.pitch * (1 - u)
      rig.rotation.y = yaw
      camera.rotation.x = pitch
      if (u === 1) open(f.n)
      return
    }
    rig.rotation.y = yaw
    camera.rotation.x = pitch
    const dir = vec(+keys.has('KeyD') - keys.has('KeyA'), 0, +keys.has('KeyS') - keys.has('KeyW'))
      .normalize()
      .multiplyScalar(dt * 3.4)
      .applyQuaternion(rig.quaternion)
    const pos = rig.position.clone().add(dir)
    const r = Math.hypot(pos.x, pos.z - 15)
    if (r > 2.25 && r < 14.8 && stands.every((p) => pos.distanceTo(p) > 2.7)) rig.position.copy(pos)
    const facing = vec(0, 0, -1).applyQuaternion(rig.quaternion)
    let best = -1,
      score = 0
    stands.forEach((p, i) => {
      const d = p.distanceTo(rig.position),
        align = p.clone().sub(rig.position).normalize().dot(facing)
      const value = align - 0.012 * d
      if (align > 0.84 && value > score) {
        best = inWing(wing(id()), i)
        score = value
      }
    })
    light(hover >= 0 ? hover : best)
    const near =
      focus < 0 ? 0 : 1 - T.MathUtils.smoothstep(stands[slot(focus)].distanceTo(rig.position), 4.45, 7)
    prompt.style.setProperty('--near', near)
    if (best >= 0 && keys.has('KeyW') && stands[slot(best)].distanceTo(rig.position) < 4.45) {
      keys.clear()
      open(best)
    }
  }
  renderer.setAnimationLoop((ms) => {
    const dt = Math.max(0, Math.min(0.06, (ms - last) / 1000))
    last = ms
    if (!still) time += dt
    if (xr.isPresenting) {
      xrFocus = -1
      xrStep()
    } else if (free) move(dt)
    const state = getState()
    paint(
      time,
      state.id,
      state,
      free || xr.isPresenting,
      xr.isPresenting ? xrFocus : free ? focus : hover,
    )
    renderer.render(scene, camera)
  })
  reset()
  return {
    renderer,
    rig,
    roam,
    reset,
    setXRStep: (fn) => (xrStep = fn),
    pointXR: (ray, select) => {
      const target = pick(ray)
      if (target >= 0) {
        xrFocus = target
        if (select) open(target)
      }
    },
  }
}
