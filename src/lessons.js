export const titles = [
  'The atrium',
  'A single qubit',
  'Interference',
  'Entanglement',
  'Losing coherence',
  'Shor’s algorithm',
  'Catching errors',
  'Inside the fridge',
  'The state of the art',
]
export const themes = [
  'Entrance',
  'State & measurement',
  'Relative phase',
  'Two-qubit states',
  'Noise & information',
  'The 1994 breakthrough',
  'Logical qubits',
  'Superconducting chips',
  'Hardware · Dec 2026',
]
export const sources = [
  [
    'NIST · Quantum computing explained',
    'https://www.nist.gov/quantum-information-science/quantum-computing-explained',
  ],
  [
    'IBM · Quantum information',
    'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information',
  ],
  [
    'Google Quantum AI · Error correction on Willow',
    'https://research.google/blog/making-quantum-error-correction-work/',
  ],
  ['IBM · Nighthawk r2', 'https://www.ibm.com/quantum/blog/nighthawk-r2'],
  [
    'Quantinuum · Real-time decoding on Helios',
    'https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic',
  ],
  [
    'IBM · Measuring a superconducting qubit',
    'https://quantum.cloud.ibm.com/docs/en/tutorials/readout-error-mitigation-sampler',
  ],
]
export const pad = (n) => String(n).padStart(2, '0')
export const percent = (n) => Math.round(n * 100) + '%'
export function initial(id) {
  return {
    id,
    v: 0,
    w: 0,
    quiz: false,
    answer: -1,
    shots: [],
    detail: false,
    lab: false,
    theta: 0,
    gates: [],
    turn: 0,
    mixed: false,
    pattern: null,
    compare: null,
    faultCount: 0,
  }
}
export const tilt = (s) => (s.lab ? s.theta : [0, 60, 90, 120, 180][s.v])
export const p0 = (s) => Math.round((1 + Math.cos((tilt(s) * Math.PI) / 180)) * 5e6) / 1e7
export const bright = (s) => [1, 0.75, 0.5, 0.25, 0][s.v]
export const match = (s) => (s.w === 0 || s.v === 0 ? 1 : 0.5)
export const visibility = (s) => [1, 0.75, 0.5, 0.25, 0][s.v]
const quizzes = [
  null,
  [
    'You set the arrow sideways and measure just once. What appears on the screen?',
    ['One number, 0 or 1', 'A 50/50 split'],
    0,
    'One try gives a single number. The 50/50 split describes the chances before you measure. Run many fresh tries to see those chances in the counts.',
  ],
  [
    'Both paths are open. At detector A, the two contributions are +½ and −½. Where will the photon arrive?',
    ['A', 'B'],
    1,
    'The shifted waves cancel at A and reinforce at B. Both paths stayed open.',
  ],
  [
    'You measured both qubits sideways. Which setup still gave matching results every time?',
    ['The Bell pair', 'The mixture'],
    0,
    'The Bell pair matches in both directions we tried. The mixture only matches about half the time sideways.',
  ],
  [
    'Once the path was fully recorded, what happened when you shifted the wave again?',
    ['A went dark', 'A stayed at 50%'],
    1,
    'The path record removed the interference. Changing the wave setting could no longer switch A off.',
  ],
  [
    'What did Peter Shor introduce in 1994?',
    ['An algorithm', 'A working large machine'],
    0,
    'An algorithm is a set of instructions. Building a machine that can carry them out reliably is a separate challenge.',
  ],
  [
    'Both links turned orange. Could more than one error pattern explain that?',
    ['No', 'Yes'],
    1,
    'A middle flip and a flip at both ends produce the same two disagreements. The checks alone cannot tell them apart.',
  ],
  [
    'Why does this chip need a refrigerator?',
    ['To reduce heat disturbances', 'To add more qubits'],
    0,
    'Heat can push a circuit into a different energy level. Cooling helps the qubit start in its intended state.',
  ],
  [
    'Which would give you a fairer comparison of two machines?',
    ['Count all the parts', 'Test the same task and accuracy'],
    1,
    'Device counts and protected information measure different things. A fair comparison uses the same task and accuracy target.',
  ],
]
const hints = [
  '',
  'Remember the screen before you ran 100 tries. How many numbers did you see after the very first try?',
  'Add the two contributions to A before you square. What does a total of zero mean?',
  'Compare the pairs of dots from the last two steps. One setup always gave the same color in each pair.',
  'Look back at the orange dot on the flat row of bars.',
  'Think about the difference between writing instructions and building a computer.',
  'Compare 010 and 101. Which pairs disagree in each?',
  'Think about what could push the circuit into the wrong energy level.',
  'Do physical devices and protected qubits count the same thing?',
]
const hardware = [
  [
    'Willow',
    'Google tested a memory with successively larger grids. Going from 3 × 3 to 5 × 5 to 7 × 7 cut the logical error rate by a factor of about 2.14 per step.',
    'The drawing shows data sites only. Extra qubits perform checks. The result concerns storage, so a long program with gates still needs its own test.',
    '3 × 3   →   5 × 5   →   7 × 7',
    2,
  ],
  [
    'Nighthawk r2',
    'IBM reported 120 programmable superconducting qubits on this processor. Fast reset lets the same hardware be used again partway through a circuit.',
    'The chip also has 218 couplers and 120 reset elements. Counting every component as a programmable qubit would overstate what you can compute with.',
    '120 physical qubits  ·  Aug 2026',
    3,
  ],
  [
    'Helios',
    'Quantinuum reported a trapped-ion experiment encoding eight logical qubits in 30 physical qubits with Bring’s code. A GPU interpreted error checks in real time.',
    'The 30 dots represent one code block. The eight logical qubits live across that block. Additional equipment and operations are needed to run the experiment.',
    '30 physical  →  8 logical  ·  Dec 2026',
    4,
  ],
]
export function lesson(s) {
  const { id, v, w, shots, detail } = s
  const actions = []
  function button(text, run, active = false) {
    actions.push({ text, run, active })
  }
  function choose(labels) {
    labels.forEach((text, i) =>
      button(
        text,
        () => {
          s.v = i
          s.shots = []
          if (s.id === 6) s.w = 0
        },
        v === i,
      ),
    )
  }
  function cycle(label) {
    button(label, () => {
      s.v = (v + 1) % 5
      s.shots = []
    })
  }
  let body = '',
    deeper = '',
    readout = '',
    source = null,
    title = titles[id]
  if (!id)
    return {
      title: 'VR Museum of Quantum Computing for Dumbbells',
      body: 'What can a qubit do that a coin can’t? Run the experiments behind quantum computing, from a single measurement to a working chip.',
      actions,
    }
  if (s.quiz) {
    const [question, answers, right, why] = quizzes[id]
    answers.forEach((text, i) => button(text, () => (s.answer = i), s.answer === i))
    return {
      title: 'Check your intuition',
      body: question,
      actions,
      readout: s.answer < 0 ? '' : s.answer === right ? 'That’s right' : 'Let’s look again',
      explain: s.answer < 0 ? '' : s.answer === right ? why : hints[id],
      correct: s.answer === right,
    }
  }
  switch (id) {
    case 1: {
      if (s.lab) {
        body =
          'A gate changes the qubit before you read it. Start at 0. Try H twice. Now reset and try H, Z, H. Z changes a sign without changing the odds. X swaps 0 and 1.'
        deeper =
          'Hadamard (H) turns amplitudes (a, b) into (a + b, a − b) divided by √2. Z flips the sign of b. After H then Z, the amplitudes have opposite signs. One last H cancels the 0 outcome completely.'
        const reset = () => {
          s.theta = 0
          s.gates = []
        }
        const gate = (name, transform) =>
          button(name, () => {
            s.theta = (transform(s.theta) + 360) % 360
            s.gates.push(name)
          })
        gate('H', (x) => 90 - x)
        gate('Z', (x) => -x)
        gate('X', (x) => 180 - x)
        button('Reset', reset)
        button('Tilt lab', () => {
          s.lab = false
          s.detail = false
        })
        readout =
          '|0⟩   ' +
          (s.gates.length > 7 ? '… ' : '') +
          s.gates.slice(-7).join(' → ') +
          '\nP(0) ' +
          percent(p0(s)) +
          '    P(1) ' +
          percent(1 - p0(s))
        source = 1
        break
      }
      body =
        'A qubit has two reference states, 0 and 1. The arrow shows its state. Tilt from the north pole (0) to 90° and measure along the vertical Z axis. Each run starts fresh. Can you predict the split?'
      deeper =
        'A superposition combines 0 and 1 with weights called amplitudes. For this tilt, α = cos(θ/2) and β = sin(θ/2). Square their magnitudes to get probabilities. A 60° tilt gives β = ½, so only ¼ of runs give 1.'
      cycle('Tilt state')
      for (let n of [1, 100])
        button(n === 1 ? 'Measure' : 'Run 100', () => {
          s.shots = Array.from({ length: n }, () => +(Math.random() >= p0(s)))
        })
      button('Gate lab', () => {
        s.lab = true
        s.detail = false
        s.theta = 0
        s.gates = []
      })
      let ones = shots.reduce((a, b) => a + b, 0)
      readout =
        'Tilt ' +
        [0, 60, 90, 120, 180][v] +
        '°   ·   P(0) ' +
        percent(p0(s)) +
        '   P(1) ' +
        percent(1 - p0(s))
      if (shots.length) readout += '\nObserved   0 × ' + (shots.length - ones) + '    1 × ' + ones
      break
    }
    case 2:
      body =
        'A photon has two possible paths through an interferometer. Phase says where a wave is in its cycle. Shift the lower wave. At 180°, both paths are open, yet detector A goes completely dark. Where does the light go?'
      deeper =
        'Each path contributes an amplitude of magnitude ½ to A. Add before squaring. At 0°, |½ + ½|² = 1. At 180°, |½ − ½|² = 0. The sign at B is reversed, so the two probabilities always sum to 1.'
      cycle('Shift phase')
      button('Send 100', () => {
        s.shots = Array.from({ length: 100 }, () => +(Math.random() >= bright(s)))
      })
      readout =
        [0, 60, 90, 120, 180][v] + '°    A ' + percent(bright(s)) + '    B ' + percent(1 - bright(s))
      if (shots.length)
        readout +=
          '\nClicks   A × ' + shots.filter((x) => !x).length + '    B × ' + shots.filter(Boolean).length
      break
    case 3:
      body =
        'An entangled Bell pair shares one quantum state. Along Z it looks like a random mixture of 00 and 11. Switch both measurements to the horizontal X axis. Which source keeps matching?'
      deeper =
        'The Bell state (|00⟩ + |11⟩)/√2 becomes (|++⟩ + |−−⟩)/√2 when written in X outcomes (+ and −). The mixture lacks the relative phase that cancels mismatches. Either half alone still looks random.'
      choose(['Bell pair', 'Mixture'])
      button('Axis ' + (w ? 'X' : 'Z') + ' ↻', () => {
        s.w = 1 - w
        s.shots = []
      })
      button('Run 20', () => {
        s.shots = Array.from({ length: 20 }, () => {
          let a = +(Math.random() < 0.5)
          return [a, Math.random() < match(s) ? a : 1 - a]
        })
      })
      readout =
        'P(match) ' +
        percent(match(s)) +
        (shots.length ? '    Matched ' + shots.filter(([a, b]) => a === b).length + ' / 20' : '') +
        '\nBlue = ' +
        (w ? '+' : '0') +
        '    Orange = ' +
        (w ? '−' : '1')
      break
    case 4:
      body =
        'Imagine a stray particle that can record which path the photon took. Increase the path information it carries. The bright and dark outputs become harder to tell apart, even if nobody reads the record.'
      deeper =
        'The contrast V is the overlap of the two possible environment states in this model. P(A) = (1 + V cos φ)/2. With fully distinct records V = 0, so both ports give ½ at every phase.'
      cycle('More path information')
      button('Phase ' + (w ? '180°' : '0°') + ' ↻', () => (s.w = 1 - w))
      readout =
        'Contrast ' +
        percent(visibility(s)) +
        '    P(A) ' +
        percent(0.5 + (w ? -0.5 : 0.5) * visibility(s))
      break
    case 5:
      body =
        'In 1994 Peter Shor showed how a quantum computer could efficiently split a whole number into prime factors. His key insight was that interference could make a hidden repetition in arithmetic detectable.'
      deeper =
        'Think back to the dark detector. Many contributions can leave just a few likely outcomes. Shor’s insight was that a measurement could reveal evidence of a shared pattern, even though it cannot print every value in a superposition.'
      choose(['1994', 'Why it matters', 'Turn it'])
      if (v === 1) {
        body =
          'Factoring asks which primes multiply to give a number. Shor’s result changed assumptions behind some public-key cryptography. It also gave engineers a concrete reason to pursue reliable quantum computers.'
        deeper =
          'A quantum computer runs a circuit of gates, measures and sends the results to an ordinary computer. Running a long circuit means preserving phases through many imperfect operations.'
      }
      if (v === 2) {
        button('Turn 40°', () => (s.turn = (s.turn + 40) % 360))
        body =
          'Turn the sculpture until its petals match the faint outline again. Ignore the orange marker. What is the smallest positive angle that restores the shape? That angle is its rotational period.'
        deeper =
          'This threefold symmetry is a visual analogy. The crucial idea is that a global property can be more useful than any one local observation. The sculpture illustrates that distinction without simulating the algorithm.'
      }
      readout = [
        'Peter Shor   /   Bell Labs',
        'Theory   ≠   hardware',
        s.turn + '°   ·   ' + (!s.turn ? 'Start' : s.turn % 120 ? 'Keep turning' : 'Aligned!'),
      ][v]
      source = 0
      break
    case 6:
      body =
        'Several physical qubits can protect one logical qubit. Here three sites start in agreement. Flip one and compare neighbors. Orange links mean disagreement. Can you locate the flip using only the two checks? This is a simplified model of bit-flip protection.'
      deeper =
        'Agreements reveal where a change happened without telling you whether the initial bits were all 0 or all 1. Real quantum codes preserve a superposition and must also protect phase. They never make three independent copies of an unknown qubit.'
      choose(['Reset', 'Left', 'Middle', 'Right'])
      if (v)
        button('Correct', () => {
          s.v = 0
          s.w = 1
        })
      readout =
        'Checks   ' +
        [v === 1 || v === 2, v === 2 || v === 3].map((x) => (x ? 'differ' : 'agree')).join('  ·  ') +
        (!v && w ? '   ✓' : '')
      break
    case 7:
      choose(['Wiring', 'Cold stages', 'Processor'])
      body = [
        'Most of this golden chandelier is a refrigerator. Follow the control lines from the top. They carry microwave pulses that rotate qubits and bring measurement signals back to room-temperature electronics.',
        'Each plate is a step down in temperature. Anchoring wires to successive stages intercepts heat before it reaches the chip. At the bottom, mixing two helium isotopes provides cooling.',
        'The tiny chip near the bottom holds electrical circuits. Two selected energy levels in each circuit play the roles of 0 and 1. Microwave pulses can drive transitions between them.',
      ][v]
      deeper =
        'At a few gigahertz, room-temperature thermal energy would easily excite the circuit. Cooling to millikelvin temperatures helps it start in its lowest state. Other platforms, such as trapped ions, use different engineering.'
      readout = ['01   /   Microwave lines', '02   /   Thermal shielding', '03   /   Qubit chip'][v]
      break
    case 8:
      choose(hardware.map((h) => h[0]))
      ;[, body, deeper, readout, source] = hardware[v]
      break
  }
  return { title, body: detail ? deeper : body, actions, readout, source }
}
