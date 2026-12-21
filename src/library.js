import { glossary } from './glossary'
import { order, number, section, parts, wing, chapters } from './course'
import { titles, themes, pad, sources } from './lessons'
import { sections, totalPages } from './tour'
import { portable, restore } from './progress'
export const references = [
  ...sources,
  [
    'IBM · Bloch sphere and density matrices',
    'https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/density-matrices/bloch-sphere',
  ],
  [
    'IBM · Quantum teleportation',
    'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation',
  ],
  [
    'IBM · Quantum circuits',
    'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits',
  ],
  [
    'IBM · Variational quantum eigensolver',
    'https://quantum.cloud.ibm.com/learning/en/courses/quantum-diagonalization-algorithms/vqe',
  ],
  [
    'IBM · Quantum chemistry with VQE',
    'https://quantum.cloud.ibm.com/learning/en/courses/quantum-chem-with-vqe/index',
  ],
  [
    'IBM · When to use error correction',
    'https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii',
  ],
  [
    'NIST · Trapped ions and quantum physics',
    'https://www.nist.gov/physics/nists-quantum-research-highlights',
  ],
  [
    'NIST · Single atoms in optical tweezers',
    'https://www.nist.gov/publications/single-atom-trapping-metasurface-lens-optical-tweezer',
  ],
]
export const sourceLink = (i) =>
  '<a target="_blank" rel="noopener noreferrer" href="' +
  references[i][1] +
  '">' +
  references[i][0] +
  ' ↗</a>'
const related = (id) =>
  ({
    1: [1, 6],
    2: [1, 8],
    3: [7, 8],
    4: [6],
    5: [0],
    6: [11],
    7: [5],
    8: [2, 3, 4],
    19: [7],
    30: [12],
    31: [13],
    32: [1, 6],
  })[id] ||
  [
    [1, 6],
    [8, 7],
    [8, 9, 10],
    [11, 2],
  ][wing(id)]
export function readingHTML(state, p, canSave, pages) {
  const { id } = state
  return `<div class="paperTools">
   <button id="leaveBook" class="ghost">← Museum</button>
   <div><button id="smaller" aria-label="Smaller text">A−</button><button id="larger" aria-label="Larger text">A+</button></div>
 </div>
 <article style="--reading-scale:${p.size}" tabindex="0">
 <div class="eyebrow">Part ${wing(id) + 1} / ${parts[wing(id)]}</div>
 <h2>${titles[id]}</h2><div class="byline">Chapter ${pad(number(id))} · ${pages.length} sections · ${canSave ? 'Saved on this device' : 'Session only'}</div>
 ${pages
   .map(
     (
       [heading, text, value, dots, comparison],
       i,
     ) => `<section data-page="${i}"><h3>${heading}<button data-star="${i}" aria-label="Bookmark ${heading}" aria-pressed="${p.marks.some((m) => m.id === id && m.page === i)}">★</button></h3>
 ${text
   .split('\n')
   .map((line) => '<p>' + line + '</p>')
   .join('')}
 ${dots ? '<div class="trials" aria-label="100 measurements">' + dots.map((n) => '<i class="n' + n + '"></i>').join('') + '</div>' : ''}
 ${comparison ? '<div class="comparison">' + comparison.map(([name, odds]) => '<div><span>' + name + '</span><b>' + odds + '</b></div>').join('') + '</div>' : ''}
 ${chapters[id] && i === 1 ? '<div id="experiment"></div>' : ''}
 ${value ? '<div class="readout">' + value.replaceAll('\n', '<br>') + '</div>' : ''}
 <button class="jump" data-jump="${i}">Try this step ↗</button></section>`,
   )
   .join('')}
 <aside><h3>Further reading</h3>${related(id)
   .map((i) => '<p>' + sourceLink(i) + '</p>')
   .join('')}</aside>
 <div class="actions"><button id="bookQuiz" class="primary">Check your understanding →</button></div>
 </article>
 <div class="paperFoot"><span id="readingPosition"></span><button id="bookNext">Next chapter →</button></div>`
}
let index
export function contents({ p, id, popup, modal, open, replace, canSave }) {
  index ??= order
    .slice(1)
    .map((i) => ({
      id: i,
      head: titles[i] + ' ' + themes[i],
      pages: sections(i).map(([title, body]) => ({ title, body })),
    }))
  popup(
    'Contents',
    `
 <p class="subtle">${p.completed.length} of 32 chapter checks passed · ${canSave ? 'Saved in this browser' : 'Storage unavailable'}</p>
 <input id="find" type="search" placeholder="Search chapters, examples and concepts…" aria-label="Search book"/>
 <div class="tabs"><button class="active">Chapters</button><button>Bookmarks (${p.marks.length})</button><button>Progress</button><button>Glossary</button></div>
 <div id="results"></div>`,
  )
  modal.classList.add('library')
  modal.addEventListener('close', () => modal.classList.remove('library'), { once: true })
  const out = modal.querySelector('#results'),
    input = modal.querySelector('#find')
  const buttons = [...modal.querySelectorAll('.tabs button')]
  const bind = () =>
    out.querySelectorAll('[data-room]').forEach(
      (b) =>
        (b.onclick = () => {
          modal.close()
          open(+b.dataset.room, b.dataset.page != null ? +b.dataset.page : null)
        }),
    )
  function item(n, page, title) {
    const pos = p.states[n]
    const detail =
      title ?? (pos ? 'Resume · Step ' + (pos.page + 1) + ' of ' + totalPages(n) : themes[n])
    return `<button data-room="${n}" ${page != null ? 'data-page="' + page + '"' : ''} class="${id === n ? 'active' : ''}"><span class="tag">${pad(number(n))}</span><span>${titles[n]}<small>${detail}</small></span>${p.completed.includes(n) ? '<em>✓</em>' : ''}</button>`
  }
  function search() {
    const q = input.value.trim().toLowerCase()
    if (!q) {
      out.innerHTML = parts
        .map(
          (part, i) =>
            '<h3>' +
            pad(i + 1) +
            ' · ' +
            part +
            '</h3><div class="grid">' +
            order
              .slice(1 + i * 8, 9 + i * 8)
              .map((n) => item(n))
              .join('') +
            '</div>',
        )
        .join('')
    } else {
      const hits = []
      for (const entry of index) {
        if (entry.head.toLowerCase().includes(q)) hits.push(item(entry.id))
        entry.pages.forEach(({ title, body }, i) => {
          if ((title + ' ' + body).toLowerCase().includes(q)) hits.push(item(entry.id, i, title))
        })
      }
      out.innerHTML = hits.length
        ? '<div class="grid">' + hits.join('') + '</div>'
        : '<p>No matching sections. Try “phase” or “error”.</p>'
    }
    bind()
  }
  function terms() {
    const q = input.value.trim().toLowerCase()
    out.innerHTML =
      glossary
        .filter(([term, meaning]) => (term + ' ' + meaning).toLowerCase().includes(q))
        .map(
          ([term, meaning, n]) =>
            '<div class="term"><h3>' +
            term +
            '</h3><p>' +
            meaning +
            '</p><button data-room="' +
            n +
            '" data-page="0">' +
            section(n) +
            ' →</button></div>',
        )
        .join('') || '<p>No matching terms.</p>'
    bind()
  }
  function tab(i) {
    buttons.forEach((b, k) => b.classList.toggle('active', i === k))
    input.hidden = i !== 0 && i !== 3
    input.oninput = i === 3 ? terms : search
    input.placeholder = i === 3 ? 'Find a term…' : 'Search chapters, examples and concepts…'
    if (i === 3) return terms()
    if (i === 0) return search()
    if (i === 1) {
      out.innerHTML = p.marks.length
        ? '<div class="grid">' +
          p.marks.map((m) => item(m.id, m.page, index[number(m.id) - 1].pages[m.page].title)).join('') +
          '</div>'
        : '<p>Use the star beside a section to save it here.</p>'
      return bind()
    }
    out.innerHTML = `<h3>Pick up on another device</h3><p>Your place, experiments, and bookmarks are saved locally as you go. Export a small file to transfer chapter positions, passed checks, reading preferences and bookmarks. Random samples and lab settings stay on this device.</p>
   <div class="row"><button id="export" class="ghost">Export progress</button><label class="ghost file">Choose file<input type="file" id="import" accept=".json,application/json"></label></div><p id="fileStatus" role="status"></p>`
    out.querySelector('#export').onclick = () => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([portable(p)], { type: 'application/json' }))
      link.download = 'museum-progress.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    }
    out.querySelector('#import').onchange = async (e) => {
      const status = out.querySelector('#fileStatus')
      const file = e.target.files[0]
      if (!file) return
      try {
        if (file.size > 50000) throw Error()
        const imported = restore(await file.text())
        status.innerHTML =
          'This file has ' +
          imported.completed.length +
          ' passed checks and ' +
          imported.marks.length +
          ' bookmarks. This replaces progress in this browser.<br><button class="ghost">Use this progress</button>'
        status.querySelector('button').onclick = () => {
          modal.close()
          replace(imported)
        }
      } catch {
        status.textContent =
          'That file could not be read. Choose a progress file exported by this museum.'
      }
    }
  }
  buttons.forEach((b, i) => (b.onclick = () => tab(i)))
  input.oninput = search
  search()
}
