import './style.css'
import { createScene } from './scene'
import { titles, themes, pad, sources } from './lessons'
import { enter, tour } from './tour'
import { setupVR } from './vr'

const $ = (sel) => document.querySelector(sel)
const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  full: 'M3 9V4h5 M16 4h5v5 M3 15v5h5 M16 20h5v-5',
  mute: 'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
  sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  vr: 'M5 5h14q3 0 3 3v8q0 3-3 3h-2c-2 0-3-4-5-4s-3 4-5 4H5q-3 0-3-3V8q0-3 3-3Z M6 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0 M15 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
  left: 'M20 12H4 M11 5l-7 7 7 7',
  right: 'M4 12h16 M13 5l7 7-7 7',
  mouse: 'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0z M12 6v4',
  clock: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M12 6v6l4 2',
  close: 'M6 6l12 12 M18 6 6 18',
}
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>'
  )
}
document.querySelectorAll('[data-icon]').forEach((i) => (i.outerHTML = icon(i.dataset.icon)))
const modal = $('#modal'),
  panel = $('#panel')
function popup(name, html) {
  modal.innerHTML =
    '<button class="close" aria-label="Close">' +
    icon('close') +
    '</button><div class="eyebrow">Quantum Museum</div><h2>' +
    name +
    '</h2>' +
    html
  $('.close').onclick = () => modal.close()
  modal.showModal()
  modal.scrollTop = 0
}
modal.addEventListener('click', (e) => {
  const r = modal.getBoundingClientRect()
  if (
    e.target === modal &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
    modal.close()
})
let sound = false,
  audio
function note(n = 0) {
  if (!sound) return
  const now = audio.currentTime
  for (let f of [1, 1.5, 2]) {
    const gain = audio.createGain(),
      o = audio.createOscillator()
    o.frequency.value = 196 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19][n % 9] / 12) * f
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.052 / f, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55)
    o.connect(gain)
    gain.connect(audio.destination)
    o.start()
    o.stop(now + 1.6)
  }
}
$('#audio').onclick = () => {
  sound = !sound
  if (sound) {
    audio ??= new AudioContext()
    audio.resume()
    note(state.id)
  } else audio.suspend()
  const b = $('#audio')
  b.innerHTML = icon(sound ? 'sound' : 'mute')
  b.title = sound ? 'Disable sound' : 'Enable sound'
  b.setAttribute('aria-label', b.title)
}
if (!document.fullscreenEnabled) $('#full').hidden = true
$('#full').onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
const sourceLink = (i) =>
  '<a target="_blank" rel="noopener noreferrer" href="' + sources[i][1] + '">' + sources[i][0] + ' ↗</a>'
$('#help').onclick = () =>
  popup(
    'Visitor guide',
    `
<p>Drag to look around and use W, A, S, D to walk. Near another exhibit, press E to open it. Press R or Escape to return to your original view. Use the arrow keys to jump between rooms. On touchscreens, swipe the scene to look around and tap the arrows to travel.</p>
<p>Follow the orange button at your own pace. Back restores the previous step. At the end of each guide, choose “Explore freely” to experiment, or try a question. Inside free exploration, “Go deeper” opens the math or engineering. The sound button turns on musical feedback for your actions.</p>
<h3>In a headset</h3><p>Open the HTTPS site in a WebXR browser. Point a controller at the panel and pull the trigger to interact. Use the Room buttons to teleport. The headset’s system menu also lets you exit.</p>
<h3>About the collection</h3>
<p>Idealized simulations run locally. The sculptures are teaching models. The hardware gallery is a December 2026 snapshot of published results, including manufacturer reports.</p>
` + sources.map((_, i) => '<p>' + sourceLink(i) + '</p>').join(''),
  )
const idFromHash = () => (/^#[0-8]$/.test(location.hash) ? Number(location.hash.slice(1)) : 0)
let state = enter(idFromHash()),
  scene,
  vr
let visited = new Set()
function go(n) {
  state = enter((n + 9) % 9)
  history.replaceState(null, '', '#' + state.id)
  note(state.id)
  scene?.reset()
  render()
}
window.onhashchange = () => go(idFromHash())
function step(d) {
  go(state.id + d)
}
$('#brand').onclick = () => go(0)
$('#prev').onclick = () => step(-1)
$('#next').onclick = () => step(1)
$('#map').onclick = () => {
  popup(
    'Exhibit map',
    '<div class="grid">' +
      titles
        .map(
          (name, i) =>
            `<button data-room="${i}" class="${i === state.id ? 'active' : ''}"><span class="tag">${pad(i)}</span><span>${name}<small>${themes[i]}${visited.has(i) ? '  ✓' : ''}</small></span></button>`,
        )
        .join('') +
      '</div>',
  )
  modal.querySelectorAll('[data-room]').forEach(
    (b) =>
      (b.onclick = () => {
        modal.close()
        go(+b.dataset.room)
      }),
  )
}
function model() {
  const s = state,
    l = tour(s, step)
  const local = (a) => ({
    ...a,
    run: () => {
      const page = s.page
      a.run()
      if (s !== state) return
      note(s.v + 1)
      render(page === s.page)
    },
  })
  return { ...l, actions: l.actions.map(local), controls: l.controls.map(local) }
}
function render(local = false) {
  const l = model(),
    id = state.id
  visited.add(id)
  document.body.classList.toggle('home', !id)
  document.body.classList.toggle('lesson', !!id)
  $('#position').innerHTML =
    `<b>${pad(id)}</b><span><i style="width:${((id + 1) / 9) * 100}%"></i></span>08`
  const focused = document.activeElement?.dataset?.act
  const previous = panel.scrollTop
  const keyboard =
    panel.contains(document.activeElement) && document.activeElement?.matches(':focus-visible')
  if (!id) {
    panel.innerHTML = `<div class="eyebrow">VR Museum of</div>
    <h1 aria-label="VR Museum of Quantum Computing for Dumbbells"><span class="title-line">Quantum</span><span class="title-line">Computing</span><em>for Dumbbells</em></h1>
    <p>${l.body}</p>
    <div class="actions"><button class="primary" data-act="0">Begin tour ${icon('right')}</button><span class="duration">${icon('clock')} 8 exhibits · Self-paced</span></div>`
  } else {
    const dots = l.dots
      ? '<div class="trials" aria-hidden="true">' +
        l.dots.map((n) => '<i class="n' + n + '"></i>').join('') +
        '</div>'
      : ''
    panel.innerHTML = `<div class="eyebrow">${l.section}</div>
    ${l.progress ? '<div class="tag progress">' + l.progress + '</div>' : ''}
    <h2>${l.title}</h2>${l.body
      .split('\n')
      .map((line) => '<p>' + line + '</p>')
      .join('')}
    ${l.comparison ? '<div class="comparison">' + l.comparison.map(([name, odds]) => '<div><span>' + name + '</span><b>' + odds + '</b></div>').join('') + '</div>' : ''}
    ${dots}
    <div class="row">${l.actions.map((a, i) => `<button data-act="${i}" class="ghost ${a.active ? 'active' : ''}">${a.text}</button>`).join('')}</div>
    <div aria-live="polite"><div class="readout">${l.readout.replaceAll('\n', '<br>')}</div>${l.explain ? '<p>' + l.explain + '</p>' : ''}</div>
    ${l.source != null ? '<div class="source">' + sourceLink(l.source) + '</div>' : ''}
    <div class="actions">${l.controls.map((a, i) => `<button data-act="${i + l.actions.length}" class="${a.primary ? 'primary' : 'ghost'}">${a.text} ${a.primary ? icon('right') : ''}</button>`).join('')}</div>`
  }
  const buttons = [...l.actions, ...l.controls]
  panel.setAttribute('aria-label', l.title)
  panel.querySelector('h2')?.setAttribute('tabindex', '-1')
  if (!local && keyboard) panel.querySelector('h2')?.focus({ preventScroll: true })
  panel.querySelectorAll('[data-act]').forEach((b) => (b.onclick = buttons[b.dataset.act].run))
  if (local && keyboard && focused != null)
    panel.querySelector('[data-act="' + focused + '"]')?.focus({ preventScroll: true })
  panel.scrollTop = local ? previous : 0
  vr?.draw(l)
}
render()
await Promise.all([
  document.fonts.load('500 16px "Inter Variable"'),
  document.fonts.load('500 16px "JetBrains Mono Variable"'),
])
try {
  scene = createScene(() => state, step)
  vr = setupVR(scene, model, step, popup)
} catch (err) {
  console.error(err)
  popup(
    '3D view unavailable',
    '<p>Enable WebGL 2 and hardware acceleration in your browser, then reload. You can still use the text and experiments.</p>',
  )
}
