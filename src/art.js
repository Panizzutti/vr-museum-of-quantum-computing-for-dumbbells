import * as T from 'three'
export const PI = Math.PI,
  TAU = 2 * PI,
  blue = 0x93dfff,
  fire = 0xff773f
export const vec = (...a) => new T.Vector3(...a)
export function group(p, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  p.add(g)
  g.position.set(x, y, z)
  return g
}
export function mesh(p, geo, color, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, color.isMaterial ? color : new T.MeshBasicMaterial({ color }))
  p.add(m)
  m.position.set(x, y, z)
  return m
}
export function ring(p, r, t, c, x = 0, y = 0, z = 0) {
  const m = mesh(p, new T.TorusGeometry(r, t, 6, 128), c, x, y, z)
  m.rotation.x = PI / 2
  return m
}
export const orb = (p, r, c, ...pos) => mesh(p, new T.SphereGeometry(r, 28, 18), c, ...pos)
export const box = (p, w, h, d, c, ...pos) => mesh(p, new T.BoxGeometry(w, h, d), c, ...pos)
export function texture(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}
const bloom = texture(128, 128, (c) => {
  let grad = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [a, b] of [
    [0, 1],
    [0.12, 0.73],
    [0.3, 0.34],
    [0.6, 0.09],
    [1, 0],
  ])
    grad.addColorStop(a, 'rgba(255,255,255,' + b + ')')
  c.fillStyle = grad
  c.fillRect(0, 0, 128, 128)
})
export function glow(p, c, w, h, x = 0, y = 0, z = 0, opacity = 0.55) {
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: bloom,
      color: c,
      opacity,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  )
  s.position.set(x, y, z)
  s.scale.set(w, h, 1)
  p.add(s)
  return s
}
export function label(p, str, x, y, z, size = 0.2, color = '#d1edff') {
  let map = texture(1024, 128, (c) => {
    c.fillStyle = color
    c.font = '500 79px "JetBrains Mono Variable",monospace'
    c.textAlign = 'center'
    c.fillText(str, 512, 90)
  })
  let s = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false }))
  s.scale.set(size * 8, size, 1)
  s.position.set(x, y, z)
  p.add(s)
  return s
}
export function tube(p, pts, r, c, closed = false) {
  return mesh(
    p,
    new T.TubeGeometry(new T.CatmullRomCurve3(pts, closed), pts.length * 2, r, 6, closed),
    c,
  )
}
export function points(p, coords, colours, size, opacity = 1) {
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  const m = new T.Points(
    geo,
    new T.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: T.AdditiveBlending,
      map: bloom,
      fog: false,
    }),
  )
  p.add(m)
  return m
}
// A continuously curving bundle of fibres, with each orbit transported in the local normal plane.
export function atrium(p) {
  const g = group(p, 0, 2.24, 0)
  const curve = (t) =>
    vec(
      Math.sin(t) + 2 * Math.sin(2 * t),
      Math.cos(t) - 2 * Math.cos(2 * t),
      -1.42 * Math.sin(3 * t),
    ).multiplyScalar(0.515)
  let core = [],
    cc = [],
    strands = [],
    sc = [],
    halo = [],
    hc = [],
    lines = [],
    lc = []
  const cold = new T.Color(0x489bff),
    hot = new T.Color(0xff5115),
    ice = new T.Color(0xafeaff),
    gold = new T.Color(0xffae54)
  for (let j = 0; j < 196; j++) {
    const a = TAU * Math.random(),
      rad = 0.115 + Math.random() * 0.32,
      offs = Math.random(),
      f = j % 6 === 0
    let last
    const n = f ? 510 : 334,
      gain = (f ? 0.32 : 1) * (0.46 + Math.random() * 0.76)
    for (let i = 0; i < n; i++) {
      let t = ((i + offs) * TAU) / n
      const center = curve(t),
        tan = curve(t + 0.002)
          .sub(curve(t - 0.002))
          .normalize()
      const u = vec(0, 0, 1).cross(tan).normalize(),
        v = tan.clone().cross(u)
      let phase = a + 3 * t + 0.65 * Math.sin(4 * t + a),
        r = rad * (0.74 + 0.28 * Math.sin(t * 5 + a))
      let noise = f ? 0 : Math.pow(Math.random(), 6) * 0.21
      const pt = center
        .addScaledVector(u, (r + noise) * Math.cos(phase))
        .addScaledVector(v, (r + noise) * Math.sin(phase))
      const mix = T.MathUtils.smoothstep(
        Math.sin(2 * t - 0.86) + 0.36 * Math.cos(phase) + 0.19 * Math.sin(5 * t),
        -0.08,
        0.36,
      )
      const pale = Math.pow(Math.cos(a + 2 * t), 8) * 0.82
      let col = cold.clone().lerp(ice, pale).lerp(hot.clone().lerp(gold, pale), mix).multiplyScalar(gain)
      ;(f ? strands : core).push(...pt.toArray())
      ;(f ? sc : cc).push(...col.toArray())
      if (f && last) {
        const tint = col.clone().multiplyScalar(3.2)
        lines.push(...last.toArray(), ...pt.toArray())
        lc.push(...tint.toArray(), ...tint.toArray())
      }
      last = pt
      if (i % 11 === 0) {
        halo.push(...pt.toArray())
        hc.push(...col.toArray())
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(lines, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(lc, 3))
  g.add(
    new T.LineSegments(
      geo,
      new T.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.67,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  )
  points(g, core, cc, 0.04, 0.96)
  points(g, strands, sc, 0.021, 0.84)
  points(g, halo, hc, 0.205, 0.115)
  glow(p, 0x346ab2, 7, 6, 0, 2, -0.8, 0.24)
  g.rotation.z = 0.33
  return (t) => {
    g.rotation.y = 0.03 + 0.29 * Math.sin(t * 0.21)
    g.rotation.x = 0.06 + 0.14 * Math.cos(t * 0.3)
    g.rotation.z = 0.38 + 0.21 * Math.sin(t * 0.16)
    g.position.y = 2.23 + 0.07 * Math.sin(t * 0.68)
  }
}
