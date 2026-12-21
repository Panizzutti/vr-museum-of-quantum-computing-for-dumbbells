import * as T from 'three'
import { figure } from './experiments'
import { box, glow, group, label, orb, ring, tube, vec, blue, fire, PI } from './art'

const pale = 0xffefd7,
  dim = 0x415b78
function line(g, from, to, col, width = 0.012) {
  const d = to.clone().sub(from)
  const o = box(g, width, d.length(), width, col, ...from.clone().lerp(to, 0.5).toArray())
  o.quaternion.setFromUnitVectors(vec(0, 1, 0), d.normalize())
  return o
}
function pointer(g, from, to, col) {
  const d = to.clone().sub(from)
  if (d.length() < 0.001) return
  line(g, from, to, col, 0.032)
  const tip = new T.Mesh(new T.ConeGeometry(0.073, 0.18, 16), new T.MeshBasicMaterial({ color: col }))
  tip.position.copy(to).addScaledVector(d.normalize(), -0.08)
  tip.quaternion.setFromUnitVectors(vec(0, 1, 0), d)
  g.add(tip)
  glow(g, col, 0.55, 0.55, ...to.toArray())
}
function clear(g) {
  g.traverse((o) => {
    if (o.isSprite) {
      if (o.userData.ownMap) o.material.map.dispose()
    } else o.geometry?.dispose()
    o.material?.dispose()
  })
  g.clear()
}
function tag(g, str, x, y, size = 0.21) {
  if (str) label(g, str, x, y, 0.15, size).userData.ownMap = true
}
function draw(g, s) {
  const { kind, angle, values, labels } = figure(s),
    a = (angle * PI) / 180
  if (kind === 'sphere') {
    for (let i = 0; i < 10; i++) {
      const r = ring(g, 1.26, 0.007, dim)
      r.rotation.set(0, (i * PI) / 10, 0)
    }
    ring(g, 1.26, 0.012, blue)
    for (let n of [-1, 1]) tag(g, n < 0 ? '1' : '0', 0, n * 1.52, 0.27)
    orb(g, 0.058, pale)
    const length = values[0] ?? 1
    pointer(g, vec(), vec(Math.sin(a), Math.cos(a), 0).multiplyScalar(1.26 * length), fire)
    return
  }
  if (kind === 'phase') {
    const left = vec(-0.71, 0, 0),
      mid = vec(0.45, 0, 0),
      end = vec(0.45 + 1.16 * Math.cos(a), 1.16 * Math.sin(a), 0)
    ring(g, 1.16, 0.009, dim, 0.45, 0, 0).rotation.x = 0
    pointer(g, left, mid, blue)
    pointer(g, mid, end, fire)
    pointer(g, left.clone().setZ(0.06), end.clone().setZ(0.06), pale)
    orb(g, 0.046, pale, ...left.toArray())
    tag(g, angle + '°', 0, -1.45, 0.29)
    return
  }
  if (kind === 'curve') {
    const f = (t) =>
      vec((t - 0.5) * 3.25, 0.95 * (0.6 * Math.cos(2 * PI * t) + 0.8 * Math.sin(2 * PI * t)), 0)
    tube(
      g,
      Array.from({ length: 101 }, (_, i) => f(i / 100)),
      0.022,
      blue,
    )
    line(g, vec(-1.65, 0, 0), vec(1.65, 0, 0), dim)
    orb(g, 0.085, fire, ...f(angle / 360).toArray())
    glow(g, fire, 0.95, 0.95, ...f(angle / 360).toArray())
    for (const n of [0, 90, 180, 270, 360]) tag(g, n + '°', f(n / 360).x, -1.28)
    return
  }
  if (kind === 'ions' || kind === 'links' || kind === 'route') {
    const n = kind === 'route' ? 6 : 3,
      d = 3 / (n - 1)
    for (let i = 0; i < n; i++) {
      const x = -1.5 + d * i,
        ion = kind === 'ions',
        links = kind === 'links'
      const col = (links ? i + 1 === s.v : ion ? i === 1 : i === 0 || i === angle) ? fire : blue
      const o = group(g, x)
      o.userData.ion = ion
        ? [
            [1, 1, 1],
            [-1, 0, 1],
            [0.5, -1, 0.5],
          ][s.v][i]
        : 0
      orb(o, ion ? 0.128 : 0.115, col)
      glow(o, col, 1.15, 1.15)
      for (let j = 0; j < 4; j++)
        ring(o, n === 3 ? 0.36 : 0.21, 0.006, dim).rotation.set(0, (j * PI) / 4, 0)
      if (!ion)
        tag(
          g,
          links ? ['L', 'M', 'R'][i] : i === 0 ? 'A' : i === angle ? 'B' : String(i + 1),
          x,
          -0.66,
          0.25,
        )
      if (i < n - 1) {
        const lit = links ? s.v === i + 1 || s.v === i + 2 : !ion && i < angle
        box(g, d - 0.22, lit ? 0.04 : 0.012, 0.015, lit ? fire : dim, x + d / 2, 0, -0.04)
      }
    }
    return
  }
  if (kind === 'grid') {
    const columns = s.id === 29 ? 8 : Math.sqrt(values.length)
    const d = 2.85 / columns
    values.forEach((v, i) => {
      const x = ((i % columns) - (columns - 1) / 2) * d,
        y = ((values.length / columns - 1) / 2 - Math.floor(i / columns)) * d
      const col = s.id === 29 ? (v ? fire : blue) : v ? blue : dim
      orb(g, Math.min(0.15, d * 0.28), col, x, y, 0)
      if (col !== dim) glow(g, col, d, d, x, y, 0, 0.62)
      if (s.id === 29 && i < 8) tag(g, String(i + 1), x, -0.68)
    })
    return
  }
  const span = 3.12 / values.length,
    signed = kind === 'signed',
    base = signed ? 0 : -0.91
  line(g, vec(-1.68, base, 0), vec(1.68, base, 0), blue)
  values.forEach((v, i) => {
    const x = (i - (values.length - 1) / 2) * span,
      scale = s.id === 9 ? 1.92 / Math.max(...values) : signed ? 1.25 : 1.9
    const h = v * scale,
      col = (s.id === 27 || s.id === 13 ? i === s.v : i % 2) ? fire : blue
    const bar = box(g, span * 0.64, 1, 0.24, col, x, base + h / 2)
    const cap = glow(g, col, span * 1.4, 0.48, x, base + h, 0.02, 0.58)
    bar.userData.column = { base, h, cap }
    tag(g, labels[i], x, -1.28, values.length > 6 ? 0.17 : 0.23)
    if (values.length <= 4 && s.id !== 27)
      tag(
        g,
        signed ? v.toFixed(2) : +(100 * v).toFixed(1) + '%',
        x,
        base + h + (v < -0.001 ? -0.19 : 0.22),
        0.2,
      )
  })
}
export function exhibit(id, p) {
  const g = group(p, 0, 2.18)
  glow(p, 0x296ad0, 5, 4, 0, 2, -1, 0.35)
  let last, changed
  let bars = []
  return (time, state) => {
    const s = state || { id, v: 0 }
    const k = s.v + '-' + s.seed
    if (k !== last) {
      clear(g)
      draw(g, s)
      const previous = bars
      bars = g.children.filter((o) => o.userData.column)
      changed = time
      bars.forEach((bar, i) => {
        const c = bar.userData.column
        c.from = previous[i]?.userData.column.current ?? c.h
      })
      last = k
    }
    const fraction = time === 0 ? 1 : T.MathUtils.smoothstep(time - changed, 0, 0.42)
    for (const bar of bars) {
      const c = bar.userData.column
      c.current = T.MathUtils.lerp(c.from, c.h, fraction)
      bar.position.y = c.base + c.current / 2
      bar.scale.y = Math.max(0.018, Math.abs(c.current))
      c.cap.position.y = c.base + c.current
    }
    g.rotation.y = 0.085 * Math.sin(time * 0.4)
    for (const o of g.children)
      if (o.userData.ion) o.position.y = 0.48 * o.userData.ion * Math.sin(time * 2.7)
  }
}
