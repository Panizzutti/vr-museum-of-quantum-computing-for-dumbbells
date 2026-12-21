import { replayHTML, attachReplays } from './replay'
import './style.css'
import { createScene } from './scene'
import { titles, pad } from './lessons'
import { enter, tour, seek, totalPages, readingPlan } from './tour'
import { order, number, section, resolveHash, hashFor, chapters } from './course'
import { load, save } from './progress'
import { contents, readingHTML, sourceLink, references } from './library'
import './course.css'
import './study.css'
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
    note(number(state.id) % 9)
  } else audio.suspend()
  const b = $('#audio')
  b.innerHTML = icon(sound ? 'sound' : 'mute')
  b.title = sound ? 'Disable sound' : 'Enable sound'
  b.setAttribute('aria-label', b.title)
}
if (!document.fullscreenEnabled) $('#full').hidden = true
$('#full').onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
$('#help').onclick = () =>
  popup(
    'Visitor guide',
    `
<p>Step by step shows one idea and its experiment. Full chapter puts the same steps on one scrolling page. Switch at any time. A− and A+ adjust the text in both views.</p>
<p>Drag to look around and use W, A, S, D to walk. Walk toward a lit exhibit to open it, or tap the glowing display. Tap the model during a lesson to look around. Use the arrow keys to jump between rooms. On touchscreens, swipe the scene to look around and tap the arrows to travel.</p>
<p>Follow the orange button at your own pace. Back restores the previous step. At the end of each guide, choose “Explore freely” to experiment, or try a question. Inside free exploration, “Go deeper” opens the math or engineering. The sound button turns on musical feedback for your actions.</p>
<h3>In a headset</h3><p>Open the HTTPS site in a WebXR browser. Point a controller at the panel and pull the trigger to interact. Use the Chapter buttons to teleport. Aim at a display and pull the trigger to open it. The headset’s system menu also lets you exit.</p>
<h3>About the collection</h3>
<p>Idealized simulations run locally. The sculptures are teaching models. The hardware gallery is a December 2026 snapshot of published results, including manufacturer reports.</p>
` + references.map((_, i) => '<p>' + sourceLink(i) + '</p>').join(''),
  )
let progress = load(),
  canSave = save(progress)
let state = enter(0),
  scene,
  vr,
  reader = false,
  scrollTimer
const remember = () => {
  if (state.id) {
    progress.last = state.id
    progress.states[state.id] = state
  }
  canSave = save(progress)
}
function toggleMark(id, page) {
  const index = progress.marks.findIndex((m) => m.id === id && m.page === page)
  if (index < 0) progress.marks.push({ id, page })
  else progress.marks.splice(index, 1)
  remember()
  return index < 0
}
function go(n, page = null, read = reader, replace = false) {
  clearTimeout(scrollTimer)
  const next = page != null ? seek(n, page) : (progress.states[n] ?? enter(n))
  state = next
  reader = !!(n && read && !scene?.renderer.xr.isPresenting)
  if (page != null) delete progress.scroll[n]
  if (!replace && location.hash !== hashFor(n)) history.pushState(null, '', hashFor(n))
  document.body.classList.toggle('reading', reader)
  note(number(n) % 9)
  // The camera fits the model to the actual lesson column, including on first entry.
  document.body.classList.toggle('home', !n)
  document.body.classList.toggle('lesson', !!n)
  scene?.reset()
  render()
}
window.onhashchange = () => go(resolveHash(location.hash), null, progress.reader, true)
function step(d) {
  const n = order[(number(state.id) + d + order.length) % order.length]
  go(n, null, progress.reader)
}
$('#brand').onclick = () => go(0)
$('#prev').onclick = () => step(-1)
$('#next').onclick = () => step(1)
$('#map').onclick = () =>
  contents({
    p: progress,
    id: state.id,
    popup,
    modal,
    open: go,
    canSave,
    replace: (p) => {
      progress = p
      save(p)
      go(p.last, null, p.reader)
    },
  })
function setReader(want) {
  progress.reader = want
  go(state.id || progress.last || 1, null, want)
}
$('#reader').onclick = () => {
  if (!reader) setReader(true)
}
$('#guided').onclick = () => {
  if (reader) setReader(false)
}
$('#gallery').onclick = () => scene?.roam()
const sizes = [0.9, 1, 1.15, 1.3]
function updateType() {
  document.body.style.setProperty('--reading-scale', progress.size)
  $('#smaller').disabled = progress.size === sizes[0]
  $('#larger').disabled = progress.size === sizes.at(-1)
}
function changeSize(d) {
  const area = panel.querySelector('article') || panel
  const anchor = area.querySelector('[data-page="' + state.page + '"]')
  const offset = anchor ? anchor.offsetTop - area.scrollTop : 0
  progress.size = sizes[Math.max(0, Math.min(sizes.length - 1, sizes.indexOf(progress.size) + d))]
  updateType()
  if (anchor) area.scrollTop = anchor.offsetTop - offset
  updateScrollHint()
  remember()
}
$('#smaller').onclick = () => changeSize(-1)
$('#larger').onclick = () => changeSize(1)
function showReader() {
  const s = state,
    id = s.id
  const plan = readingPlan(s)
  panel.innerHTML = readingHTML(s, progress, canSave, plan.pages)
  panel.setAttribute('aria-label', titles[id])
  const choose = (i) => (chapters[id] ? { ...plan.at(i), v: state.v, seed: state.seed } : plan.at(i))
  function experiment() {
    const box = $('#experiment')
    if (!box) return
    const l = tour({ ...state, quiz: false }, step)
    box.innerHTML =
      '<div class="tag">Experiment</div><div class="row">' +
      l.actions
        .map(
          (a, i) =>
            '<button data-lab="' +
            i +
            '" class="ghost ' +
            (a.active ? 'active' : '') +
            '" aria-pressed="' +
            !!a.active +
            '">' +
            a.text +
            '</button>',
        )
        .join('') +
      '</div><div class="readout" aria-live="polite">' +
      l.readout +
      '</div>'
    box.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          const k = +b.dataset.lab
          const moved = choose(state.page)
          tour(moved, step).actions[k].run()
          state = moved
          remember()
          experiment()
          box.querySelectorAll('button')[k].focus({ preventScroll: true })
        }),
    )
  }
  experiment()
  const paper = panel.querySelector('article')
  attachReplays(panel)
  $('#bookNext').onclick = () => step(1)
  if (number(id) === 32) $('#bookNext').textContent = 'Return home'
  $('#bookQuiz').onclick = () => {
    const q = choose(totalPages(id) - 1)
    q.quiz = true
    progress.states[id] = q
    progress.reader = false
    go(id, null, false)
  }
  paper.querySelectorAll('[data-jump]').forEach(
    (b) =>
      (b.onclick = () => {
        progress.reader = false
        progress.states[id] = choose(+b.dataset.jump)
        delete progress.scroll[id]
        go(id, null, false)
      }),
  )
  paper
    .querySelectorAll('[data-star]')
    .forEach(
      (b) => (b.onclick = () => b.setAttribute('aria-pressed', String(toggleMark(id, +b.dataset.star)))),
    )
  const items = [...paper.querySelectorAll('section')]
  const fraction = progress.scroll[id]
  if (fraction != null) paper.scrollTop = fraction * (paper.scrollHeight - paper.clientHeight)
  else if (s.page) paper.scrollTop = items[s.page].offsetTop - 12
  const sync = () => {
    if (!reader || state.id !== id) return
    const f = paper.scrollTop / Math.max(1, paper.scrollHeight - paper.clientHeight)
    const top = paper.getBoundingClientRect().top + paper.clientHeight * 0.25
    const i =
      f >= 0.998
        ? items.length - 1
        : Math.max(
            0,
            items.findLastIndex((el) => el.getBoundingClientRect().top <= top),
          )
    if (i !== state.page) {
      state = choose(i)
    }
    $('#readingPosition').textContent =
      'Step ' + (i + 1) + ' / ' + items.length + ' · ' + Math.round(100 * f) + '%'
    progress.scroll[id] = f
    progress.states[id] = state
    clearTimeout(scrollTimer)
    scrollTimer = setTimeout(remember, 150)
  }
  paper.onscroll = sync
  sync()
}
window.addEventListener('pagehide', remember)
function model() {
  const s = state,
    l = tour(s, step)
  if (!s.id && progress.last) {
    l.controls = [
      { text: 'Resume', primary: true, run: () => go(progress.last, null, progress.reader) },
      { text: 'Start at 1', run: () => go(1, 0, false) },
    ]
    l.resume = section(progress.last) + ' · Step ' + (progress.states[progress.last]?.page + 1 || 1)
  }
  const local = (a) => ({
    ...a,
    run: () => {
      const page = s.page,
        wasQuiz = s.quiz,
        wasExploring = s.explore
      a.run()
      if (s !== state) return
      if (s.quiz && tour(s, step).correct && !progress.completed.includes(s.id))
        progress.completed.push(s.id)
      delete progress.scroll[s.id]
      note((s.v % 8) + 1)
      render(page === s.page && s.quiz === wasQuiz && s.explore === wasExploring)
    },
  })
  return { ...l, actions: l.actions.map(local), controls: l.controls.map(local) }
}
function updateScrollHint() {
  $('#more').hidden =
    reader || !state.id || panel.scrollHeight - panel.clientHeight - panel.scrollTop < 4
}
panel.addEventListener('scroll', updateScrollHint)
new ResizeObserver(updateScrollHint).observe(panel)
$('#more').onclick = () =>
  panel.scrollBy({
    top: Math.max(100, panel.clientHeight - 120),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
function render(local = false) {
  const l = model(),
    id = state.id
  remember()
  updateType()
  $('#guided').setAttribute('aria-pressed', String(!reader))
  $('#reader').setAttribute('aria-pressed', String(reader))
  $('#gallery').innerHTML = '<b>' + number(id) + '</b><span>' + titles[id] + '</span>' + icon('full')
  $('#gallery').setAttribute(
    'aria-label',
    'Explore gallery from exhibit ' + number(id) + ' – ' + titles[id],
  )
  $('#position').innerHTML =
    `<b>${pad(number(id))}</b><span><i style="width:${(number(id) / 32) * 100}%"></i></span>32`
  vr?.draw(l)
  if (reader) {
    showReader()
    updateScrollHint()
    return
  }
  const focused = document.activeElement?.dataset?.act
  const previous = panel.scrollTop
  const keyboard =
    panel.contains(document.activeElement) && document.activeElement?.matches(':focus-visible')
  if (!id) {
    panel.innerHTML = `<div class="eyebrow">VR Museum of</div>
    <h1 aria-label="VR Museum of Quantum Computing for Dumbbells"><span class="title-line">Quantum</span><span class="title-line">Computing</span><em>for Dumbbells</em></h1>
    <p>${l.resume ? 'Continue where you left off.' : l.body}</p>
    ${l.resume ? '<div class="resumeLine">' + l.resume + '</div>' : ''}
    <div class="actions"><button class="primary" data-act="0">${l.controls[0].text} ${icon('right')}</button>
    ${l.resume ? '<button class="ghost" data-act="1">Start at 1</button>' : '<button class="ghost" id="browse">' + icon('grid') + ' All chapters</button>'}</div>
    <div class="duration" id="syllabus">32 chapters · ${canSave ? 'Progress saves automatically' : 'Progress lasts for this session'}</div>`
    if ($('#browse')) $('#browse').onclick = () => $('#map').click()
  } else {
    const dots = l.dots && l.readout ? replayHTML(l.dots) : ''
    panel.innerHTML = `<div class="stepMeta"><div class="eyebrow">Chapter ${number(id)} / ${titles[id]}</div>
    ${l.progress ? '<div class="tag progress">' + l.progress + '<button id="star" aria-label="Bookmark this step" aria-pressed="' + progress.marks.some((m) => m.id === id && m.page === state.page) + '">★</button></div>' : ''}</div>
    <h2>${l.title}</h2>${l.body
      .split('\n')
      .map((line) => '<p>' + line + '</p>')
      .join('')}
    ${l.comparison ? '<div class="comparison">' + l.comparison.map(([name, odds]) => '<div><span>' + name + '</span><b>' + odds + '</b></div>').join('') + '</div>' : ''}
    ${dots}
    <div class="labActions"><div class="row">${l.actions.map((a, i) => `<button data-act="${i}" class="ghost ${a.active ? 'active' : ''}">${a.text}</button>`).join('')}</div>
    <div aria-live="polite"><div class="readout">${l.readout.replaceAll('\n', '<br>')}</div>${l.explain ? '<p>' + l.explain + '</p>' : ''}</div></div>
    ${l.source != null ? '<div class="source">' + sourceLink(l.source) + '</div>' : ''}
    <div class="actions">${l.controls.map((a, i) => `<button data-act="${i + l.actions.length}" class="${a.primary ? 'primary' : 'ghost'}">${a.text} ${a.primary ? icon('right') : ''}</button>`).join('')}</div>`
  }
  attachReplays(panel)
  const buttons = [...l.actions, ...l.controls]
  panel.setAttribute('aria-label', l.title)
  panel.querySelector('h2')?.setAttribute('tabindex', '-1')
  if (!local && keyboard) panel.querySelector('h2')?.focus({ preventScroll: true })
  panel.querySelectorAll('[data-act]').forEach((b) => (b.onclick = buttons[b.dataset.act].run))
  if (local && keyboard && focused != null)
    panel.querySelector('[data-act="' + focused + '"]')?.focus({ preventScroll: true })
  panel.scrollTop = local ? previous : 0
  updateScrollHint()
  if ($('#star'))
    $('#star').onclick = (e) =>
      e.currentTarget.setAttribute('aria-pressed', String(toggleMark(id, state.page)))
}
go(resolveHash(location.hash), null, progress.reader, true)
await Promise.all([
  document.fonts.load('500 16px "Inter Variable"'),
  document.fonts.load('500 16px "JetBrains Mono Variable"'),
])
try {
  scene = createScene(() => state, step)
  vr = setupVR(scene, model, step, popup, () => {
    if (reader) go(state.id, null, false)
  })
} catch (err) {
  console.error(err)
  popup(
    '3D view unavailable',
    '<p>Enable WebGL 2 and hardware acceleration in your browser, then reload. You can still use the text and experiments.</p>',
  )
}
