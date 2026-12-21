import * as T from 'three'
import { PI, TAU, group, mesh, orb, box, glow, ring, label, tube, points, vec, blue, fire } from './art'
import { checkLinks } from './physics'
import { initial, tilt, bright, visibility } from './lessons'
const faint = 0x416b91
const warm = 0xffac69
function bead(g, r, color, x, y, z) {
  const b = group(g, x, y, z)
  orb(b, r, color)
  glow(b, color, 7 * r, 7 * r, 0, 0, 0, 0.68)
  return b
}
function circle(g, r, col, x = 0, y = 0, z = 0) {
  let a = ring(g, r, 0.009, col, x, y, z)
  a.rotation.x = 0
  return a
}
function qubit(g) {
  const globe = group(g)
  const r = 1.3
  for (let i = 0; i < 12; i++) {
    let a = circle(globe, r, i === 0 ? blue : faint)
    a.rotation.y = (PI * i) / 12
  }
  for (let i = -4; i <= 4; i++)
    ring(globe, Math.sqrt(r * r - i * i * 0.064), 0.007, i === 0 ? blue : faint, 0, i * Math.sqrt(0.064))
  glow(g, 0x296ad0, 5, 5, 0, 0, 0, 0.68)
  label(g, '0', 0, 1.53, 0, 0.33)
  label(g, '1', 0, -1.51, 0, 0.33)
  const arrow = group(g)
  box(arrow, 0.038, 1.3, 0.038, warm, 0, 0.65, 0)
  mesh(arrow, new T.ConeGeometry(0.095, 0.22, 20), fire, 0, 1.19)
  bead(arrow, 0.068, 0xffddaa, 0, 1.3, 0)
  glow(arrow, fire, 1.4, 1.4, 0, 1.3, 0)
  bead(g, 0.07, 0xffffff, 0, 0, 0)
  const mixed = group(g)
  for (const sign of [-1, 1]) {
    bead(mixed, 0.085, warm, 0, sign * 1.3, 0)
    label(mixed, '50%', 0.45, sign * 1.3, 0, 0.24, '#ffb485')
  }
  let from = 0,
    target,
    started
  return (t, s) => {
    mixed.visible = !!s.mixed
    mixed.rotation.z = s.compare?.after ? PI / 2 : 0
    arrow.visible = !mixed.visible
    const angle = (-tilt(s) * PI) / 180
    if (angle !== target) {
      from = target == null ? angle : arrow.rotation.z
      target = angle
      started = t
    }
    const turn = Math.atan2(Math.sin(target - from), Math.cos(target - from))
    arrow.rotation.z = t === 0 ? target : from + turn * T.MathUtils.smoothstep(t - started, 0, 0.54)
    globe.rotation.y = t * 0.14
  }
}
function optics(g) {
  const lines = []
  for (let i = 0; i < 2; i++) {
    const sign = i ? -1 : 1,
      c = i ? fire : blue
    const path = [
      [-1.85, 0],
      [-1.24, 0],
      [-0.8, sign * 0.77],
      [0.6, sign * 0.77],
      [1.06, 0],
    ].map(([x, y]) => vec(x, y, 0))
    tube(g, path, 0.014, faint)
    const trace = new T.BufferGeometry().setFromPoints(Array.from({ length: 121 }, () => vec()))
    let line = new T.Line(trace, new T.LineBasicMaterial({ color: c }))
    line.frustumCulled = false
    g.add(line)
    let detector = bead(g, 0.14, c, 1.55, sign * 0.57, 0)
    tube(g, [vec(1.06, 0, 0), vec(1.55, sign * 0.57, 0)], 0.017, c)
    label(g, i ? 'B' : 'A', 1.56, sign * 1.14, 0, 0.27)
    for (let x of [-0.8, 0.6]) bead(g, 0.065, c, x, sign * 0.77, 0)
    lines.push({ sign, trace, detector })
  }
  for (let x of [-1.24, 1.06]) box(g, 0.055, 0.59, 0.22, 0xc0eaff, x, 0, 0).rotation.z = -0.75
  label(g, 'PHASE', -0.1, -1.36, 0, 0.22, '#ffb485')
  return (t, s) =>
    lines.forEach(({ sign, trace, detector }, i) => {
      let p = trace.attributes.position
      for (let j = 0; j <= 120; j++) {
        const arg = (j / 120) * TAU * 3 - t * 3.1 + (i ? Math.acos(2 * bright(s) - 1) : 0)
        p.setXYZ(j, -0.8 + (j / 120) * 1.4, sign * 0.77 + 0.2 * Math.cos(arg), 0.2 * Math.sin(arg))
      }
      p.needsUpdate = true
      detector.scale.setScalar(0.12 + 1.5 * Math.sqrt(i ? 1 - bright(s) : bright(s)))
    })
}
function pairs(g) {
  const labs = [label(g, 'Z', 0, 1.48, 0, 0.27), label(g, 'X', 0, 1.48, 0, 0.27)]
  let signals = []
  for (let i = 0; i < 2; i++) {
    let x = i ? 0.82 : -0.82
    let a = group(g, x, 0.45)
    bead(a, 0.23, i ? fire : blue, 0, 0, 0)
    for (let j = 0; j < 7; j++) circle(a, 0.59, j === 0 ? blue : faint).rotation.y = (j * PI) / 7
    signals.push(a)
  }
  const link = group(g)
  for (let k = 0; k < 8; k++) {
    let pts = Array.from({ length: 50 }, (_, j) => {
      let x = j / 49,
        ang = TAU * (k / 8 + x)
      return vec((x - 0.5) * 1.64, 0.45 + 0.21 * Math.sin(ang), 0.21 * Math.cos(ang))
    })
    tube(link, pts, 0.009, k % 2 ? blue : warm)
  }
  const dots = Array.from({ length: 40 }, (_, i) =>
    orb(
      g,
      0.057,
      blue,
      ((Math.floor(i / 2) % 10) - 4.5) * 0.28,
      -0.61 - 0.43 * Math.floor(i / 20) - 0.154 * (i % 2),
      0,
    ),
  )
  label(g, 'PAIR OUTCOMES', 0, -1.54, 0, 0.18)
  return (t, s) => {
    signals.forEach((a, i) => {
      a.rotation.y = t * (i ? -0.33 : 0.33)
      a.rotation.z = s.w ? 1.57 : 0
    })
    link.visible = !s.v
    labs.forEach((l, i) => (l.visible = i === s.w))
    dots.forEach((a, i) => {
      let val = s.shots[Math.floor(i / 2)]?.[i % 2]
      a.material.color.set(val == null ? faint : val ? fire : blue)
    })
  }
}
function noise(g) {
  let rays = []
  for (let i = 0; i < 49; i++) {
    let x = (i - 24) * 0.066
    let beam = box(g, 0.043, 1, 0.05, i % 2 ? blue : 0x5ca7f7, x, 0, 0)
    rays.push(beam)
  }
  let signal = bead(g, 0.1, fire, 0, 0, 0.17)
  label(g, 'INTERFERENCE', 0, 1.48, 0, 0.23)
  const phase = [label(g, '0°', 0, -1.43, 0, 0.22), label(g, '180°', 0, -1.43, 0, 0.22)]
  return (t, s) => {
    rays.forEach((a, i) => {
      let h = 0.024 + 2 * (0.5 + 0.5 * visibility(s) * Math.cos((TAU * 3 * (i - 24)) / 48 + PI * s.w))
      a.scale.y = h
      a.position.y = h / 2 - 1
    })
    phase.forEach((v, i) => (v.visible = i === s.w))
    signal.position.y = rays[24].scale.y - 1
  }
}
function symmetry(g) {
  const rot = group(g)
  let a = [],
    c = []
  const outline = group(g, 0, 0, -0.08)
  for (let i = 0; i < 3; i++) {
    let petal = group(rot)
    petal.rotation.z = (i * TAU) / 3
    const ref = group(outline)
    ref.rotation.z = (i * TAU) / 3
    for (let j = 0; j < 19; j++) {
      const q = j / 18
      let pts = Array.from({ length: 75 }, (_, n) => {
        let t = (n * TAU) / 75
        return vec(
          (0.27 + q * 0.38) * Math.sin(t),
          0.77 + (0.77 - q * 0.32) * Math.cos(t),
          0.33 * Math.sin(2 * t + q * PI),
        )
      })
      if (!j) tube(ref, pts, 0.028, 0xa0bad1, true)
      tube(petal, pts, 0.009, j % 5 === 0 ? 0xc2ecff : j > 9 ? 0x529ffc : 0xff9a5c, true)
    }
  }
  for (let i = 0; i < 640; i++) {
    let t = (i * TAU) / 640
    a.push(1.66 * Math.sin(t), 1.66 * Math.cos(t), 0)
    c.push(0.8, 0.85, 1)
  }
  points(rot, a, c, 0.033)
  bead(rot, 0.09, fire, 0, 1.66, 0)
  glow(g, 0x258cff, 4, 4, 0, 0, 0, 0.55)
  return (t, s) => {
    outline.visible = s.v === 2
    rot.rotation.z = s.v === 2 ? (-s.turn * PI) / 180 : -t * 0.16
  }
}
function code(g) {
  const nodes = [-1.17, 0, 1.17].map((x, i) => {
    const a = group(g, x, 0)
    let ball = bead(a, 0.18, blue, 0, 0, 0)
    for (let j = 0; j < 5; j++) circle(a, 0.42, faint).rotation.y = (PI * j) / 5
    label(g, ['L', 'M', 'R'][i], x, -0.85, 0, 0.28)
    return { a, ball }
  })
  let checks = [-0.59, 0.59].map((x) => box(g, 0.38, 0.06, 0.065, blue, x, 0, 0))
  return (t, s) => {
    const bits = s.pattern || [1, 2, 3].map((i) => Number(i === s.v))
    const checksNow = checkLinks(bits)
    nodes.forEach(({ a, ball }, i) => {
      a.rotation.y = t * 0.4
      ball.children.forEach((b) => b.material.color.set(bits[i] ? fire : blue))
    })
    checks.forEach((b, i) => b.material.color.set(checksNow[i] ? fire : blue))
  }
}
function fridge(g) {
  const rot = group(g)
  const brass = new T.MeshStandardMaterial({ color: 0xf9b165, roughness: 0.27, metalness: 0.27 })
  const parts = [group(rot), group(rot), group(rot)]
  for (let i = 0; i < 5; i++) {
    let r = 1.13 - 0.11 * i,
      y = 1.42 - 0.59 * i
    mesh(parts[1], new T.CylinderGeometry(r, r, 0.098, 72), brass, 0, y, 0)
    ring(parts[1], r, 0.012, warm, 0, y + 0.045)
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 10
      mesh(
        parts[1],
        new T.CylinderGeometry(0.036, 0.036, 0.14, 8),
        brass,
        0.92 * r * Math.sin(a),
        y,
        0.92 * r * Math.cos(a),
      )
    }
  }
  for (let j = 0; j < 44; j++) {
    const a = (j * TAU) / 44
    let path = Array.from({ length: 90 }, (_, k) => {
      let r = 0.93 - (0.57 * k) / 90 + 0.04 * Math.sin(k * 0.5)
      let theta = a + 0.12 * Math.sin(k * 0.21)
      return vec(r * Math.sin(theta), 1.57 - (2.82 * k) / 89, r * Math.cos(theta))
    })
    tube(parts[0], path, j % 4 ? 0.012 : 0.024, j % 4 ? brass : 0x92bde3)
  }
  box(parts[2], 0.76, 0.23, 0.7, 0x4085ba, 0, -1.35)
  box(parts[2], 0.52, 0.17, 0.51, brass, 0, -1.53)
  const halo = glow(rot, blue, 2.4, 1.26, 0, -1.38, 0.26)
  return (t, s) => {
    rot.rotation.y = t * 0.26
    rot.rotation.x = 0.15
    parts.forEach((part, i) => (part.visible = i === s.v || s.v !== 2))
    halo.visible = s.v === 2
    parts[2].scale.setScalar(s.v === 2 ? 2.45 : 1)
    parts[2].position.y = s.v === 2 ? 3.5 : 0
    if (s.v === 2) halo.position.y = 0
    else halo.position.y = -1.38
    parts[0].traverse((obj) => {
      if (obj.isMesh && obj.material !== brass) obj.material.color.set(s.v === 0 ? blue : 0x52667c)
    })
  }
}
function chips(g) {
  const rot = group(g)
  let sites = new T.InstancedMesh(new T.SphereGeometry(0.084, 14, 10), new T.MeshBasicMaterial(), 120)
  rot.add(sites)
  sites.frustumCulled = false
  const halo = glow(rot, 0x367cca, 5, 4, 0, 0, -0.2, 0.53)
  const m = new T.Matrix4(),
    col = new T.Color()
  let prev = ''
  return (t, s) => {
    let x = [3, 5, 7][Math.floor(t / 2) % 3]
    let [nx, ny] = [
      [x, x],
      [12, 10],
      [6, 5],
    ][s.v]
    rot.rotation.y = 0.27 * Math.sin(t * 0.5)
    if (prev === nx) return
    prev = nx
    sites.count = nx * ny
    for (let i = 0; i < sites.count; i++) {
      const d = 3 / nx
      m.makeScale(d * 3, d * 3, d * 3)
      m.setPosition(((i % nx) - (nx - 1) / 2) * d, (Math.floor(i / nx) - (ny - 1) / 2) * d, 0)
      sites.setMatrixAt(i, m)
      sites.setColorAt(i, col.set(s.v === 2 ? warm : blue))
    }
    sites.instanceMatrix.needsUpdate = true
    sites.instanceColor.needsUpdate = true
  }
}
export function sculpture(id, p) {
  const g = group(p, 0, 2.21)
  glow(p, 0x3569be, 5, 5, 0, 2.1, -0.8, 0.28)
  const update = [null, qubit, optics, pairs, noise, symmetry, code, fridge, chips][id](g)
  const def = initial(id)
  return (t, s) => update(t, s || def)
}
