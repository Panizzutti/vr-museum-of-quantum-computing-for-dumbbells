import { strict as assert } from 'node:assert'
import { initial, lesson, p0, bright, match, visibility, tilt } from './src/lessons.js'
function click(s, text) {
  let b = lesson(s).actions.find((a) => a.text === text)
  assert.ok(b, 'Missing action ' + text)
  b.run()
}
for (let id = 1; id <= 8; id++) {
  const s = initial(id)
  const l = lesson(s)
  assert.ok(l.body && l.actions.length)
  for (const a of l.actions) {
    a.run()
    s.detail = true
    assert.ok(lesson(s).body)
    s.detail = false
  }
  s.quiz = true
  let correct = 0
  for (const a of lesson(s).actions) {
    a.run()
    assert.ok(lesson(s).explain)
    correct += Number(lesson(s).correct)
  }
  assert.equal(correct, 1)
}
const q = initial(1)
click(q, 'Run 100')
assert.equal(q.shots.length, 100)
assert.ok(q.shots.every((x) => x === 0))
for (let p of [0.75, 0.5, 0.25, 0]) {
  click(q, 'Tilt state')
  assert.equal(p0(q), p)
}
click(q, 'Gate lab')
for (const a of ['H', 'H']) click(q, a)
assert.equal(p0(q), 1)
for (const a of ['H', 'Z', 'H']) click(q, a)
assert.equal(tilt(q), 180)
assert.equal(p0(q), 0)
click(q, 'X')
assert.equal(p0(q), 1)
const wave = initial(2)
for (let i = 0; i < 4; i++) click(wave, 'Shift phase')
assert.equal(bright(wave), 0)
click(wave, 'Send 100')
assert.equal(
  wave.shots.reduce((a, b) => a + b),
  100,
)
const pair = initial(3)
click(pair, 'Axis Z ↻')
click(pair, 'Run 20')
assert.ok(pair.shots.every(([a, b]) => a === b))
click(pair, 'Mixture')
assert.equal(match(pair), 0.5)
const env = initial(4)
env.v = 4
assert.equal(visibility(env), 0)
const toy = initial(5)
click(toy, 'Turn it')
for (let i = 0; i < 3; i++) click(toy, 'Turn 40°')
assert.match(lesson(toy).readout, /Aligned/)
const check = initial(6)
click(check, 'Middle')
assert.match(lesson(check).readout, /differ  ·  differ/)
click(check, 'Correct')
assert.equal(check.v, 0)
console.log('Passed all 8 lesson and quiz checks')

import { enter, tour } from './src/tour.js'
for (let id = 1; id <= 8; id++) {
  const s = enter(id)
  const view = () =>
    tour(s, () => {
      throw Error('Unexpected room change')
    })
  const next = () =>
    view()
      .controls.find((b) => b.primary)
      .run()
  let pages = 0
  while (!s.quiz) {
    const l = view()
    assert.ok(l.title && l.body && l.progress)
    assert.equal(l.controls.filter((b) => b.primary).length, 1)
    if (id === 1) {
      assert.doesNotMatch(l.body, /equator|amplitudes|Z axis|α|β/)
      assert.equal(s.shots.length, [0, 0, 1, 1, 0, 1, 100, 100, 0, 0, 0, 0][pages])
      if (pages === 9 || pages === 10) {
        assert.equal(l.comparison.length, 2)
        assert.equal(s.compare.after, pages === 10)
        if (pages === 10) assert.equal(s.compare.a, 100)
        l.actions.find((a) => a.text === 'See B').run()
        assert.ok(s.mixed)
        l.actions.find((a) => a.text === 'See A').run()
        assert.ok(!s.mixed)
      }
      if (pages === 2) assert.equal(s.shots[0], 0)
      if (pages === 3) assert.equal(s.shots[0], 1)
      if (pages === 5) {
        const first = s.shots[0]
        next()
        assert.equal(view().dots.length, 100)
        view().controls[0].run()
        assert.deepEqual(s.shots, [first])
      }
    }
    if (l.actions.some((b) => b.text === 'Explore freely')) {
      l.actions.find((b) => b.text === 'Explore freely').run()
      assert.equal(s.explore, true)
      view().controls[0].run()
      assert.equal(view().body, l.body)
    }
    next()
    assert.ok(++pages <= 12)
  }
  assert.ok(pages >= 3)
  if (id === 1) {
    assert.equal(pages, 12)
    assert.match(view().body, /sideways.*once/)
    assert.doesNotMatch(
      view().body +
        view()
          .actions.map((a) => a.text)
          .join(''),
      /amplitudes|equator|Z measurement/,
    )
  }
  view().actions[0].run()
  if (view().correct) view().actions[1].run()
  assert.equal(view().controls.at(-1).text, 'Try again')
  assert.ok(view().explain)
  next()
  assert.equal(s.answer, -1)
  view().controls[0].run()
  assert.ok(!s.quiz && view().progress)
}
console.log('Passed guided steps, replay, review, quiz hints and beginner vocabulary checks')
import { circuit, checkLinks, noFault } from './src/physics.js'
assert.equal(circuit(['H']).zero, 0.5)
assert.equal(circuit(['H', 'read']).zero, 0.5)
assert.equal(circuit(['H', 'H']).zero, 1)
assert.equal(circuit(['H', 'read', 'H']).zero, 0.5)
assert.equal(circuit(['H', 'Z', 'H']).zero, 0)
assert.deepEqual(checkLinks([0, 1, 0]), checkLinks([1, 0, 1]))
assert.equal(noFault(1000).toFixed(3), '0.368')
console.log('Passed interference, mixture, ambiguous error and reliability checks')

import { order, hashFor, resolveHash, wing, slot, inWing, chapters } from './src/course.js'
import { totalPages, sections, seek } from './src/tour.js'
import { settings, figure, sliced } from './src/experiments.js'
import { blank, portable, restore } from './src/progress.js'
assert.equal(new Set(order).size, 33)
assert.equal(resolveHash('#5'), 5)
let words = 0,
  steps = 0
for (const id of order.slice(1)) {
  assert.equal(resolveHash(hashFor(id)), id)
  assert.equal(inWing(wing(id), slot(id)), id)
  const pages = sections(id)
  steps += pages.length
  words += pages
    .map(([h, t]) => h + ' ' + t)
    .join(' ')
    .split(/\s+/).length
  const state = enter(id)
  const view = () =>
    tour(state, () => {
      throw Error('Unexpected chapter change')
    })
  assert.equal(pages.length, totalPages(id))
  for (let i = 0; i < pages.length; i++) {
    const l = view()
    assert.equal(state.page, i)
    assert.equal(l.title, pages[i][0])
    assert.ok(l.body.length > 45)
    assert.equal(seek(id, i).page, i)
    if (chapters[id]) {
      for (let v = 0; v < settings[id].length; v++) {
        l.actions[v].run()
        const f = figure(state)
        assert.ok(f.values.every(Number.isFinite) && Number.isFinite(f.angle))
        assert.doesNotMatch(f.caption, /NaN|undefined/)
      }
    }
    l.controls.find((b) => b.primary).run()
  }
  assert.equal(state.quiz, true)
  const answers = view().actions.map((a) => {
    a.run()
    return view().correct
  })
  assert.equal(answers.filter(Boolean).length, 1)
}
const sample = blank()
sample.last = 32
sample.states[32] = seek(32, 3)
sample.completed = [1, 12]
sample.marks = [{ id: 11, page: 2 }]
const copy = restore(portable(sample))
assert.equal(copy.states[32].page, 3)
assert.deepEqual(copy.marks, sample.marks)
assert.deepEqual(copy.completed, sample.completed)
assert.throws(() => restore('{"format":"other"}'))
assert.ok(Math.abs(sliced(16) - 0.5986) < 0.002)
assert.equal(figure({ id: 17, v: 2 }).caption, 'Average win rate   85.4%')
assert.equal(figure({ id: 31, v: 1, seed: 1 }).values.length, 16)
assert.equal(figure({ id: 32, v: 2, seed: 1 }).values[1], 1)
console.log('32 chapters ·', steps, 'sections ·', words, 'words in the main route')
import { readingPlan } from './src/tour.js'
import { glossary } from './src/glossary.js'
for (const [term, definition, id] of glossary) assert.ok(term && definition && order.includes(id))
const measured = seek(1, 6)
const plan = readingPlan(measured)
assert.deepEqual(plan.at(6).shots, measured.shots)
assert.deepEqual(plan.at(10).history[6].shots, measured.shots)
assert.deepEqual(plan.at(6).shots, plan.pages[6][3])
