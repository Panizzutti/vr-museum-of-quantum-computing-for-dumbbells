import one from './book/one.js'
import two from './book/two.js'
import three from './book/three.js'
import four from './book/four.js'
import { titles, themes, pad } from './lessons.js'

export const parts = [
  'One qubit',
  'Quantum connections',
  'Computing with circuits',
  'From noise to hardware',
]
// Legacy links #1 through #8 stay attached to their original exhibits.
export const order = [
  0, 1, 9, 10, 11, 12, 2, 13, 14, 15, 16, 3, 17, 18, 19, 20, 4, 21, 22, 23, 24, 5, 25, 26, 27, 6, 28, 29,
  7, 30, 31, 8, 32,
]
export const number = (id) => order.indexOf(id)
export const wing = (id) => Math.max(0, Math.floor((number(id) - 1) / 8))
export const slot = (id) => (id ? ((number(id) - 1) % 8) + 1 : 0)
export const inWing = (w, bay) => (bay ? order[8 * w + bay] : 0)
export const section = (id) => pad(number(id)) + ' / ' + titles[id]
export const hashFor = (id) => (id <= 8 ? '#' + id : '#chapter-' + number(id))
export function resolveHash(hash) {
  const n = Number(hash.replace('#chapter-', ''))
  if (hash.startsWith('#chapter-')) return order[n] ?? 0
  return /^#[0-8]$/.test(hash) ? Number(hash.slice(1)) : 0
}
export const chapters = {}
for (const part of [one, two, three, four]) {
  for (const entry of part.trim().split(/^# /m).filter(Boolean)) {
    const [main, q] = entry.trim().split(/^\? /m)
    const [meta, ...pages] = main.trim().split(/^## /m)
    const [id, title, theme] = meta.trim().split(' | ')
    titles[id] = title
    themes[id] = theme
    const [body, left, right, correct, reason] = q.split(' | ')
    chapters[id] = {
      pages: pages.map((text) => {
        const [heading, ...paragraphs] = text.trim().split('\n')
        return [heading, paragraphs.join('\n')]
      }),
      quiz: { body, answers: [left, right], correct: +correct, reason },
    }
  }
}
