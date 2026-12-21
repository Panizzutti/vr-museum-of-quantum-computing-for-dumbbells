import * as T from 'three'
import {
  PI,
  TAU,
  group,
  mesh,
  orb,
  box,
  glow,
  ring,
  texture,
  points,
  atrium,
  vec,
  blue,
  fire,
} from './art'
import { inWing, number, wing } from './course'
import { exhibit } from './exhibits'
import { sculpture } from './sculptures'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Bake fixed architectural parts by finish to keep stereo rendering inexpensive.
function batch(p) {
  p.updateWorldMatrix(true, true)
  const inv = p.matrixWorld.clone().invert(),
    sets = new Map()
  p.traverse((m) => {
    if (!m.isMesh || m.material.map || m.material.isShaderMaterial) return
    const key = m.material.type + m.material.color.getHexString()
    if (!sets.has(key)) sets.set(key, [])
    sets.get(key).push(m)
  })
  for (const set of sets.values()) {
    if (set.length < 2) continue
    const parts = set.map((m) => m.geometry.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)))
    const geo = mergeGeometries(parts)
    if (!geo) continue
    mesh(p, geo, set[0].material)
    set.forEach((m) => m.removeFromParent())
    parts.forEach((g) => g.dispose())
  }
}

const steel = (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.36, metalness: 0.45 })
function pedestal(p) {
  const base = steel(0x263344),
    top = steel(0x425367)
  function disk(r, h, y, c) {
    return mesh(p, new T.CylinderGeometry(r, r, h, 128), c, 0, y, 0)
  }
  disk(2.42, 0.09, 0.05, base)
  disk(2.29, 0.24, 0.21, base)
  disk(2.31, 0.08, 0.37, top)
  disk(2.23, 0.015, 0.42, 0x121f2b)
  ring(p, 2.291, 0.013, 0xff8844, 0, 0.298)
  ring(p, 2.32, 0.006, 0xffdbad, 0, 0.398)
  ring(p, 2.421, 0.006, 0x536c89, 0, 0.079)
  for (let k = 0; k < 6; k++) ring(p, 1.08 + 0.18 * k, 0.005, k === 4 ? 0x84bfee : 0x345577, 0, 0.431)
  for (let i = 0; i < 18; i++) {
    const ang = (TAU * i) / 18
    glow(p, 0xff6420, 1.86, 0.19, 2.31 * Math.sin(ang), 0.3, 2.31 * Math.cos(ang), 0.34)
  }
  glow(p, 0x60baff, 4.2, 0.96, 0, 0.49, 0.52, 0.74)
  ring(p, 2.94, 0.008, 0x527190, 0, 0.006)
  ring(p, 3, 0.004, 0x4c6077, 0, 0.006)
}
function architecture(scene) {
  const center = group(scene, 0, 0, 15)
  const slate = steel(0x1d2b3c)
  const wall = texture(256, 1024, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    ;['#070e1b', '#223b58', '#385775', '#192e43', '#09121f'].forEach((v, i) =>
      g.addColorStop([0, 0.31, 0.63, 0.95, 1][i], v),
    )
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 55000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#adcfff0a' : '#00000012'
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 7 * Math.random())
    }
  })
  wall.wrapS = T.RepeatWrapping
  wall.repeat.x = 52
  mesh(
    center,
    new T.CylinderGeometry(23, 23, 11, 144, 1, true),
    new T.MeshBasicMaterial({ map: wall, side: T.BackSide }),
    0,
    5.5,
  )
  mesh(center, new T.CircleGeometry(23, 144), 0x0b121e, 0, 10).rotation.x = PI / 2
  for (let i = 0; i < 54; i++) {
    let g = group(center)
    g.rotation.y = ((i + 0.5) * TAU) / 54
    box(g, 1.05, 10, 1.54, slate, 0, 5, -21.65)
    box(g, 0.95, 10, 0.06, 0x101c2c, 0, 5, -20.88)
    if (i % 6 === 2 || i % 6 === 3) {
      box(g, 0.034, 7.3, 0.04, 0xffce96, 0.49, 3.65, -20.84)
      glow(g, 0xff7c36, 0.74, 10, 0.49, 3.44, -20.78, 0.42)
      glow(g, 0xff6a28, 2.2, 2, 0.49, 0.09, -20.78, 0.38)
    }
    box(g, 0.13, 10, 0.24, slate, 0.84, 5, -22.81)
    box(g, 0.16, 0.28, 9, slate, 0, 8, -17.5)
  }
  for (const [r, h, w, c] of [
    [20.55, 6.6, 0.21, slate],
    [20.35, 6.54, 0.027, 0xe5eaff],
    [20.45, 6.09, 0.055, slate],
    [18.8, 7.4, 0.16, slate],
    [18.55, 7.35, 0.028, 0x86b9ed],
    [12.9, 7.8, 0.4, slate],
    [12.51, 7.66, 0.042, 0xffaf7f],
    [22.87, 0.25, 0.035, 0x334963],
    [3.5, 8, 0.35, slate],
    [3.45, 7.6, 0.042, blue],
  ])
    ring(center, r, w, c, 0, h)
  for (let i = 0; i < 9; i++) {
    let g = group(center)
    g.rotation.y = ((i + 0.5) * TAU) / 9
    for (let j = 0; j < 3; j++) {
      box(g, 0.88, 8, 1.05, slate, 0, 4, -18 + j * 1.35)
      box(g, 0.033, 5, 0.02, 0xffb286, 0, 2.5, -17.46 + j * 1.35)
    }
  }
  mesh(center, new T.CylinderGeometry(1.7, 1.7, 8, 64), slate, 0, 4)
  for (let i = 0; i < 8; i++) ring(center, 1.72, 0.014, blue, 0, i + 0.26)
  // Tile seams, pools of light, and elongated reflections in the brushed stone.
  const floor = new T.ShaderMaterial({
    vertexShader: `varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader: `varying vec3 wp;
      float grain(vec2 v){return fract(sin(dot(mod(v,350.),vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        vec2 p=wp.xz-vec2(0.,15.);
        float d=length(p);
        float a=atan(p.x,-p.y), wedge=6.2831853/9.;
        float t=mod(a+wedge*.5,wedge)-wedge*.5;
        vec2 q=vec2(d*sin(t),15.-d*cos(t));
        vec2 grid=abs(fract((q+vec2(.8,0.))/1.6)-.5);
        float noise=grain(floor(q*vec2(85.,180.)));
        float lines=smoothstep(.002,.006+fwidth(q.x)*.42,min(grid.x,grid.y));
        vec3 col=vec3(.026,.046,.078)+vec3(.075,.12,.17)*exp(-length(q*vec2(.35,.29)));
        float front=exp(-abs(q.y-2.25)*.72);
        col+=vec3(.15,.32,.49)*exp(-abs(q.x+.52)*1.6)*front;
        col+=vec3(.52,.17,.052)*exp(-abs(q.x-.68)*2.3)*front;
        col+=vec3(.66,.21,.054)*exp(-abs(length(q)-2.38)*6.);
        for(int i=-2;i<=2;i++){
          float x=sin((float(i)+.5)*.116355)*20.8;
          float off=q.x-x*(1.-(q.y+5.)*.037)+.07*(noise-.5);
          col+=vec3(.78,.365,.13)*exp(-abs(off)*9.-abs(q.y+5.)*.26);
        }
        col*=.83+.28*noise+.08*grain(floor(q*vec2(10.,150.)));
        col*=.52+.48*lines;
        gl_FragColor=vec4(col,1.);
      }`,
  })
  mesh(center, new T.CircleGeometry(24, 128), floor).rotation.x = -PI / 2
  const dust = [],
    dc = []
  for (let i = 0; i < 4100; i++) {
    let a = Math.random() * TAU,
      r = 8 + Math.random() * 14
    dust.push(r * Math.sin(a), Math.random() * 7, r * Math.cos(a))
    dc.push(0.58, 0.73, 1)
  }
  points(center, dust, dc, 0.043, 0.66)
  scene.add(new T.HemisphereLight(0xbcdcff, 0x242b3d, 1.75))
  let sun = new T.DirectionalLight(0xabbfff, 2.1)
  sun.position.set(-5, 7, 2)
  scene.add(sun)
  return center
}
// A camera-facing enamel number plate stays legible from either side of the hall.
function exhibitNumber(stand, id) {
  const map = texture(256, 256, (c) => {
    c.beginPath()
    c.arc(128, 128, 121, 0, TAU)
    c.fillStyle = '#0c1522'
    c.fill()
    c.strokeStyle = '#ff8848'
    c.lineWidth = 7
    c.stroke()
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#fff4e7'
    c.font = '640 134px "Inter Variable", sans-serif'
    c.fillText(String(number(id)), 128, 135)
  })
  const marker = new T.Sprite(new T.SpriteMaterial({ map, fog: false, depthWrite: false }))
  marker.position.set(0, 4.55, 0)
  marker.scale.setScalar(1.13)
  stand.add(marker)
  return marker
}
export function buildHall(scene) {
  scene.background = new T.Color(0x091321)
  scene.fog = new T.FogExp2(0x0f1d30, 0.033)
  const center = architecture(scene)
  batch(center)
  const stands = Array.from({ length: 9 }, (_, i) => {
    let pivot = group(center)
    pivot.rotation.y = (-i * TAU) / 9
    let stand = group(pivot, 0, 0, -15)
    pedestal(stand)
    batch(stand)
    const beacon = ring(stand, 2.38, 0.032, 0xffad6a, 0, 0.46)
    const pool = glow(stand, fire, 4.2, 1.3, 0, 0.5, 1.5, 0.7)
    return { stand, beacon, pool, shows: new Map() }
  })
  return (time, index, state, free, focus = -1) => {
    const floor = wing(index)
    for (let [bay, display] of stands.entries()) {
      const id = inWing(floor, bay)
      const { stand, shows, beacon, pool } = display
      stand.visible = free || index === id
      if (!stand.visible) continue
      if (!shows.has(id)) {
        const art = group(stand)
        const animate = !id ? atrium(art) : id <= 8 ? sculpture(id, art) : exhibit(id, art)
        shows.set(id, { art, animate, marker: id ? exhibitNumber(art, id) : null })
      }
      for (const [key, { art }] of shows) art.visible = key === id
      beacon.visible = pool.visible = focus === id
      if (beacon.visible) beacon.scale.setScalar(1 + 0.02 * Math.sin(time * 3))
      const { marker, animate } = shows.get(id)
      if (marker) {
        marker.visible = free
        marker.scale.setScalar(focus === id ? 1.32 : 1.13)
        marker.position.y = 4.55 + 0.04 * Math.sin(time * 1.6 + bay)
      }
      animate(time, index === id ? state : null)
    }
  }
}
