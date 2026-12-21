import { circuit } from './physics.js'
const radians = (d) => (d * Math.PI) / 180
const percent = (n) => (100 * n).toFixed(1) + '%'
const pair = ['0', '1'],
  four = ['00', '01', '10', '11']
const labelBits = (n, len) => n.toString(2).padStart(len, '0')
const hot = (i, n = 4) => Array.from({ length: n }, (_, k) => +(k === i))
export const settings = {
  9: ['4', '20', '100', '400'],
  10: ['0°', '60°', '90°', '180°'],
  11: ['0°', '60°', '90°', '120°', '180°'],
  12: ['H then Z', 'Z then H', 'H Z H'],
  13: ['X', 'Y', 'Z'],
  14: ['50% up', '75% up', '100% up'],
  15: ['Product', 'Biased A', 'Shared'],
  16: ['Start', 'H on A', 'CNOT', 'Undo'],
  17: ['0°', '30°', '45°', '90°'],
  18: ['Up', 'Plus · CNOT', 'Plus · copies'],
  19: four,
  20: four,
  21: ['100', '110', '111'],
  22: ['B at 2', 'B at 4', 'B at 6'],
  23: ['Start', '¼ turn', '½ turn', '¾ turn'],
  24: ['1 slice', '2', '4', '16'],
  25: ['0°', '90°', '180°', '233°'],
  26: ['0°', '180°', '233°', '270°'],
  27: ['20 bits', '30 bits', '40 bits', '50 bits'],
  28: ['Clean', 'Left', 'Middle', 'Right'],
  29: ['No fault', 'Data flip', 'Bad read'],
  30: ['Together', 'Stretch', 'Breathing'],
  31: ['4 sites', '16 sites', '36 sites'],
  32: ['0%', '50%', '100%'],
}
function random(s) {
  let x = s.seed || 18345
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0
    return x / 4294967296
  }
}
function binomial(n) {
  const bins = Array(17).fill(0)
  let p = 2 ** -n
  for (let k = 0; k <= n; k++) {
    bins[Math.round((16 * k) / n)] += p
    p = (p * (n - k)) / (k + 1)
  }
  return bins
}
export function sliced(n) {
  const a = Math.PI / (2 * n),
    c = Math.cos(a),
    s = Math.sin(a)
  let x = 0,
    y = 0,
    z = 1
  for (let i = 0; i < n; i++) {
    ;[y, z] = [y * c - z * s, y * s + z * c]
    ;[x, y] = [x * c - y * s, x * s + y * c]
  }
  return (z + 1) / 2
}
export function figure(s) {
  const v = s.v,
    rand = random(s)
  let values = [],
    labels = four,
    kind = 'bars',
    caption,
    angle = 0
  switch (s.id) {
    case 9: {
      const n = [4, 20, 100, 400][v]
      values = binomial(n)
      labels = values.map((_, i) => ({ 0: '0%', 8: '50%', 16: '100%' })[i] || '')
      caption = n + ' shots   ·   spread ' + percent(0.5 / Math.sqrt(n))
      break
    }
    case 10:
      angle = [0, 60, 90, 180][v]
      kind = 'phase'
      caption = 'Squared length   ' + ((1 + Math.cos(radians(angle))) / 2).toFixed(2)
      break
    case 11:
      angle = [0, 60, 90, 120, 180][v]
      kind = 'sphere'
      caption = 'Chance of 1   ' + percent((1 - Math.cos(radians(angle))) / 2)
      break
    case 12: {
      const a = circuit(
        [
          ['H', 'Z'],
          ['Z', 'H'],
          ['H', 'Z', 'H'],
        ][v],
      )
      angle = (Math.atan2(a.x, a.z) * 180) / Math.PI
      kind = 'sphere'
      caption = ['Left', 'Right', 'Down'][v] + '   ·   P(0) ' + percent(a.zero)
      break
    }
    case 13:
      values = [0.8, 0.9, 0.5]
      labels = ['X', 'Y', 'Z']
      caption = 'Positive ' + percent(values[v]) + '   ·   mean ' + (2 * values[v] - 1).toFixed(1)
      break
    case 14:
      kind = 'sphere'
      values = [[0, 0.5, 1][v]]
      caption = 'Length ' + values[0] + '   ·   purity ' + (1 + values[0] ** 2) / 2
      break
    case 15:
      values = [
        [0.25, 0.25, 0.25, 0.25],
        [0.375, 0.375, 0.125, 0.125],
        [0.5, 0, 0, 0.5],
      ][v]
      caption = 'P(A = 0)   ' + percent(values[0] + values[1])
      break
    case 16:
      values = [hot(0), [0.5, 0, 0.5, 0], [0.5, 0, 0, 0.5], hot(0)][v]
      caption = ['Start in 00', '00 and 10', '00 and 11', 'Undo CNOT and H'][v]
      break
    case 17: {
      const theta = radians([0, 30, 45, 90][v])
      values = [1, 1, 0, 0].map((same) => 0.5 + 0.5 * (same ? Math.cos(theta) : Math.sin(theta)))
      caption = 'Average win rate   ' + percent(values.reduce((a, b) => a + b) / 4)
      break
    }
    case 18:
      values = [hot(0), [0.5, 0, 0, 0.5], [0.25, 0.25, 0.25, 0.25]][v]
      caption = ['CNOT with 00', 'Actual output', 'Hypothetical copies'][v]
      break
    case 19:
      kind = 'sphere'
      angle = [60, 120, -60, -120][v]
      caption = 'Bob applies   ' + ['nothing', 'X', 'Z', 'X then Z'][v]
      break
    case 20:
      values = hot(v)
      caption =
        'Decoded ' + four[v] + '   ·   ' + ['same, +', 'different, +', 'same, −', 'different, −'][v]
      break
    case 21: {
      const i = [4, 6, 7][v]
      values = hot(i >= 6 ? i ^ 1 : i, 8)
      labels = values.map((_, j) => labelBits(j, 3))
      caption = labels[i] + ' → ' + labels[values.indexOf(1)]
      break
    }
    case 22:
      kind = 'route'
      angle = [1, 3, 5][v]
      caption = angle - 1 + ' swaps   ·   ' + (3 * (angle - 1) + 1) + ' controlled flips'
      break
    case 23:
      kind = 'phase'
      angle = 90 * v
      caption = 'After H   ·   P(0) ' + percent((1 + Math.cos(radians(angle))) / 2)
      break
    case 24:
      values = [(3 + Math.cos(Math.PI / Math.SQRT2)) / 4, sliced([1, 2, 4, 16][v])]
      labels = ['Exact', 'Slices']
      caption = 'P(0)   ' + values.map((n) => n.toFixed(5)).join('  /  ')
      break
    case 25:
    case 26: {
      angle = (s.id === 25 ? [0, 90, 180, 233] : [0, 180, 233, 270])[v]
      values = [0.6 * Math.cos(radians(angle)), 0.8 * Math.sin(radians(angle))]
      labels = ['Z', 'X']
      kind = s.id === 25 ? 'signed' : 'curve'
      caption = 'Energy   ' + (values[0] + values[1]).toFixed(4)
      break
    }
    case 27:
      values = [20, 30, 40, 50].map((n) => n / 50)
      labels = ['20', '30', '40', '50']
      caption = 'Dense vector   ' + ['16 MiB', '16 GiB', '16 TiB', '16 PiB'][v]
      break
    case 28:
      kind = 'links'
      caption = ['Agree · agree', 'Differ · agree', 'Differ · differ', 'Agree · differ'][v]
      break
    case 29:
      kind = 'grid'
      values = Array.from({ length: 16 }, (_, i) =>
        Number(i < 8 && (v === 1 ? i >= 3 : v === 2 && i === 3)),
      )
      caption = 'Upper row   ' + values.slice(0, 8).join('')
      break
    case 30:
      kind = 'ions'
      caption = [
        'All three move together',
        'Outer ions move oppositely',
        'Center moves against both ends',
      ][v]
      break
    case 31: {
      kind = 'grid'
      let n = [4, 16, 36][v]
      values = Array.from({ length: n }, () => +(rand() < 0.9))
      caption = values.filter(Boolean).length + '/' + n + ' filled   ·   P(full) ' + percent(0.9 ** n)
      break
    }
    case 32:
      values = [0.5, 0.5 + v * 0.25].map(
        (p) => Array.from({ length: 200 }, () => Number(rand() < p)).reduce((a, b) => a + b) / 200,
      )
      labels = ['Z', 'X']
      caption =
        'Zeros in 200   ·   Z ' + Math.round(values[0] * 200) + '    X ' + Math.round(values[1] * 200)
      break
  }
  return { kind, values, labels, angle, caption }
}
