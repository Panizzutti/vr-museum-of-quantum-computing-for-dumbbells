import { order } from './course.js'
import { seek, totalPages } from './tour.js'
const key = 'quantum-museum.course.v1'
export function blank() {
  return { states: {}, completed: [], marks: [], last: 0, reader: false, size: 1, scroll: {} }
}
const valid = (id) => Number.isInteger(id) && id > 0 && order.includes(id)
function pageOk(id, page) {
  return valid(id) && Number.isInteger(page) && page >= 0 && page < totalPages(id)
}
function safe(data) {
  const p = blank()
  if (!data || typeof data !== 'object') return p
  p.marks = Array.isArray(data.marks) ? data.marks.filter((m) => pageOk(m?.id, m?.page)) : []
  p.completed = Array.isArray(data.completed) ? [...new Set(data.completed.filter(valid))] : []
  p.last = valid(data.last) ? data.last : 0
  p.reader = data.reader === true
  p.size = [0.9, 1, 1.15, 1.3].includes(data.size) ? data.size : 1
  return p
}
export function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key))
    const p = safe(data)
    for (const id of order.slice(1)) {
      const state = data?.states?.[id]
      if (state?.id !== id || !pageOk(id, state.page) || !Array.isArray(state.history)) continue
      p.states[id] = state
      const scroll = data.scroll?.[id]
      if (Number.isFinite(scroll) && scroll >= 0 && scroll <= 1) p.scroll[id] = scroll
    }
    return p
  } catch {
    return blank()
  }
}
export function save(p) {
  try {
    localStorage.setItem(key, JSON.stringify(p))
    return true
  } catch {
    return false
  }
}
// A portable progress file contains chapter positions, never arbitrary rendered text.
export function portable(p) {
  const { states, scroll, ...meta } = p
  return JSON.stringify(
    { ...meta, format: 'quantum-museum-v1', places: Object.values(states).map((s) => [s.id, s.page]) },
    null,
    2,
  )
}
export function restore(str) {
  const data = JSON.parse(str)
  if (
    data?.format !== 'quantum-museum-v1' ||
    !Array.isArray(data.places) ||
    data.places.length > order.length
  )
    throw Error('Invalid progress')
  const p = safe(data)
  for (const [id, index] of data.places) {
    if (!pageOk(id, index)) throw Error('Unknown chapter')
    p.states[id] = seek(id, index)
  }
  return p
}
