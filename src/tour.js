import { chapters, section as sectionName, number, order } from './course.js'
import { figure, settings } from './experiments.js'
import { circuit, noFault } from './physics.js'
import { initial, lesson, titles, pad, p0, bright, match } from './lessons.js'

// Each page describes the state on screen. Its button applies one change before
// showing the next page. Back restores the actual sample, even after a rerun.
const sample = (s, count, chance) => {
  s.shots = Array.from({ length: count }, () => Number(Math.random() >= chance))
}
const measure = (s, count) => sample(s, count, p0(s))
const photon = (s) => sample(s, 20, bright(s))
function pairs(s) {
  s.shots = Array.from({ length: 20 }, () => {
    const a = Number(Math.random() < 0.5)
    return [a, Math.random() < match(s) ? a : 1 - a]
  })
}
const result = (s) => 'One measurement   →   ' + s.shots[0]
const counts = (s) => {
  const ones = s.shots.filter(Boolean).length
  return 'Blue (0)   ' + (s.shots.length - ones) + '     Orange (1)   ' + ones
}
const coincidences = (s) => 'Matching pairs   ' + s.shots.filter(([a, b]) => a === b).length + ' of 20'
function compare(s, after) {
  const suffix = after ? ['H'] : []
  const run = (gates) => {
    const odds = circuit([...gates, ...suffix]).zero
    let zeros = 0
    for (let i = 0; i < 100; i++) if (Math.random() < odds) zeros++
    return zeros
  }
  // Measuring H|0> and ignoring the result prepares the same mixture as the fair coin.
  s.compare = { after, a: run(['H']), b: run(['H', 'read']) }
  s.v = after ? 0 : 2
  s.mixed = false
}
const steps = [
  [],
  [
    [
      'Start with a bit',
      'Think of a light switch. Off is 0 and on is 1. An ordinary computer calls a choice like this a bit. A quantum computer has its own version, the qubit.\nHere’s the puzzle. A qubit also gives you just 0 or 1 when you read it. So what could possibly make it different?',
      'Meet the qubit',
    ],
    [
      'Follow the arrow',
      'The orange arrow is a drawing of how we prepared the qubit. Its direction tells us what results to expect. The real device might be a tiny circuit with two energy levels.\nFor now we always ask the same question, up or down? Asking the device for a result is called measuring.',
      'Measure once',
      (s) => measure(s, 1),
    ],
    [
      'Up gives 0',
      'You got 0. With this setup, you would get 0 every time. We call this direction “up” because we drew 0 at the top of the sphere. The labels are a choice we made.\nChange just the preparation. If we point all the way down and use the same measurement, what should appear?',
      'Point down & measure',
      (s) => {
        s.v = 4
        measure(s, 1)
      },
      result,
    ],
    [
      'Down gives 1',
      'The two poles act like the switch. Up gives 0 and down gives 1. Now look halfway between them. We can prepare a qubit that points to the right.\nThe machine still has only two possible readings. There’s no button for “half a 1”.',
      'Turn sideways',
      (s) => {
        s.v = 2
        s.shots = []
      },
      result,
    ],
    [
      'An even chance',
      'With the arrow sideways, 0 and 1 are equally likely. Imagine someone tossing a fair coin. Before you look you can describe the odds. After you look you can report a result.\nThe distinction between the odds and the result matters for every experiment in this museum.',
      'Measure once',
      (s) => measure(s, 1),
      'Chance of 0   50%     Chance of 1   50%',
    ],
    [
      'Just one number',
      (s) =>
        'You got ' +
        s.shots[0] +
        '. If you immediately measured that same qubit again, you would get ' +
        s.shots[0] +
        ' again. The first measurement has left it pointing ' +
        (s.shots[0] ? 'down' : 'up') +
        '. The drawing still shows the starting setup.\nTo test the original odds, we must prepare it sideways again before every try.',
      'Run 100 tries',
      (s) => measure(s, 100),
      result,
    ],
    [
      'Look at the counts',
      (s) =>
        'Each dot is one fresh try. You got ' +
        s.shots.filter(Boolean).length +
        ' ones. With 100 fair trials, the expected count is 50. A typical fluctuation is about five either way.\nTry a new batch. Even with exactly the same setup, the count can change.',
      'What did we learn?',
      null,
      counts,
    ],
    [
      'One try or many?',
      'One try gives one number. Many fresh tries reveal the odds. But even a million tries like these would leave a mystery.\nCould someone have secretly tossed a coin and prepared up or down each time? That recipe would give exactly the same odds. We need a different experiment.',
      'Test the coin idea',
      (s) => {
        s.shots = []
        s.compare = 'setup'
      },
    ],
    [
      'Two recipes',
      'Recipe A always prepares the same sideways arrow. This is a superposition of up and down. Recipe B tosses a coin and prepares either up or down. This is a mixture.\nTry reading both vertically. The counts below come from 100 fresh tries for each recipe.',
      'Compare 100 tries',
      (s) => compare(s, false),
    ],
    [
      'Same odds',
      'The exact counts fluctuate. Both recipes predict 50% zeros. Now we change what happens before the final measurement.\nA gate is an operation that changes a qubit. We’ll use one called H. It swaps up with right and down with left. Where will the right-pointing arrow go?',
      'Apply H to both',
      (s) => compare(s, true),
    ],
    [
      'A decisive test',
      'H takes the right-pointing arrow straight up. Every measurement of recipe A now gives 0.\nIn recipe B each separate trial started up or down. H sends it right or left. Either sideways arrow gives even odds when we measure vertically. Mixing the two still gives even odds.',
      'Why that matters',
      (s) => (s.mixed = false),
      'After H   ·   zeros out of 100',
    ],
    [
      'What survived?',
      'A vertical measurement can only see the height of the arrow. H brought its sideways direction into view. The coin recipe had no consistent sideways direction to reveal.\nThat is why knowing the odds for one measurement is insufficient to describe a qubit. The next room shows how waves can explain this.',
      null,
      null,
      'Right → up → 0 every time',
    ],
  ],
  [
    [
      'Two paths',
      'A photon is a single packet of light. Follow the drawing from left to right. The first silver plate gives it two possible paths. The second brings them together. A and B are detectors. Each photon produces a single click.\nIf a photon simply picked one route at random, and each route alone gave either detector an equal chance, what would you expect?',
      'Send 20 photons',
      photon,
    ],
    [
      'A lights up',
      'All 20 went to A. In this ideal setup, even a million photons would all go to A. We need a rule that explains how two open routes to B can give zero clicks there.\nThe blue and orange waves represent the contributions of the two paths. Watch their peaks.',
      'Meet the rule',
      null,
      'A   20 clicks     B   0 clicks',
    ],
    [
      'Add, then square',
      'A contribution is called an amplitude. When two waves line up or point in opposite directions, positive and negative numbers capture the difference. Add the amplitudes for a single outcome, then square the total to get its probability.\nBut how big should each path’s contribution be? Start with a single plate.',
      'Split the wave',
    ],
    [
      'Why one half?',
      'Each plate splits a wave evenly. The two chances must each be ½. So the size of each amplitude is the number that squares to ½, about 0.707.\nA route passes through two plates. Multiply the two factors along that route to get ½. Now add the two routes to A. Both have a plus sign, so A is certain.',
      'Calculate B',
      null,
      'A    (½ + ½)² = 1',
    ],
    [
      'Why B is dark',
      'The second plate combines the incoming waves differently at its two exits. A takes their sum. B takes their difference. At B one contribution is +½ and the other is −½.\nA negative contribution is allowed because only the square of the total is a probability. At B that total is zero.',
      'Shift one wave',
      (s) => {
        s.v = 4
        s.shots = []
      },
      'B    (½ − ½)² = 0',
    ],
    [
      'Peaks meet dips',
      'The position of a wave in its cycle is called its phase. We shifted the lower wave by half a cycle. Every peak is now a dip, which reverses its sign.\nA used to add two positive contributions. One is now negative. At B, subtracting a negative turns the difference into a sum. Predict which detector will click.',
      'Send 20 more',
      photon,
      'A   (½ − ½)²       B   (½ + ½)²',
    ],
    [
      'B lights up',
      'The paths are still open. Only their relative phase changed, yet every photon went to B. This ability of contributions to reinforce or cancel one another is interference.\nThe same calculation works for the qubit from the first room. Think of the two plates as two H gates.',
      'Connect it to H',
      null,
      'A   0 clicks     B   20 clicks',
    ],
    [
      'Two gates undo it',
      'Start at 0. The first H produces the right-pointing state. A second H brings it back to 0. The two possible contributions to 1 cancel.\nInsert a gate called Z between them. It reverses one sign, just like the half-cycle shift. The arrow now points left before the last H, so the final result is 1.',
      'Try a quarter turn',
      (s) => {
        s.v = 2
        s.shots = []
      },
      'H → H   gives 0     H → Z → H   gives 1',
    ],
    [
      'Between extremes',
      'At a quarter cycle the arrows representing the two contributions point at right angles. Each has length ½. Draw them tip to tail. The squared length of the diagonal is ¼ + ¼ = ½.\nThis gives A and B equal chances. In general we square the length of the combined arrow. The earlier plus and minus signs were the straight-line case.',
      null,
      null,
      'A    50%          B    50%',
    ],
  ],
  [
    [
      'Read two at once',
      'Imagine tossing a coin. On heads, prepare two qubits pointing up. On tails, prepare both down. Each qubit looks random by itself. But once you know one result, you know the other.\nEach vertical pair of dots is one try. Matching colors mean matching results. We’ll measure vertically first.',
      'Try 20 pairs',
      (s) => {
        s.v = 1
        pairs(s)
      },
    ],
    [
      'A shared coin',
      'Every pair matches, and a single ordinary coin explains why. We call this preparation a mixture of 00 and 11.\nNow prepare a Bell pair. In this quantum state, 00 and 11 are two contributions with a definite relation between their phases. Let’s see if the same test can tell the difference.',
      'Try a Bell pair',
      (s) => {
        s.v = 0
        pairs(s)
      },
      coincidences,
    ],
    [
      'Same results so far',
      'The two recipes predict exactly the same vertical readings. As in the first room, let’s apply H before reading. This time we apply it to both qubits.\nThat is how we measure sideways. A right-pointing state becomes up, a left-pointing one becomes down. The labels Z and X mark the vertical and sideways measurements.',
      'Measure sideways',
      (s) => {
        s.w = 1
        pairs(s)
      },
      coincidences,
    ],
    [
      'Why they match',
      'Consider just the mismatched result 01. There are two ways to contribute to it, starting from 00 or from 11. The H gate on the second qubit gives the 11 contribution the opposite sign. The two equal contributions cancel.\nThe same thing happens for 10. Only 00 and 11 remain possible.',
      'Test the mixture',
      (s) => {
        s.v = 1
        pairs(s)
      },
      coincidences,
    ],
    [
      'No cancellation',
      'For the coin recipe, on any given trial only one of 00 or 11 was prepared. There is no second contribution to cancel a mismatch. Each sideways reading is independently random.\nOf four equally likely results, two match. That is why the long-run match rate is half.',
      'What does that prove?',
      null,
      coincidences,
    ],
    [
      'What each side sees',
      'The Bell pair is entangled. Its joint state cannot be replaced by a mixture of independent qubit states. The two tests rule out our shared-coin explanation. A full Bell test asks a stronger question and uses other measurement directions.\nEither observer alone still sees a random sequence. They must compare records to see the pattern.',
      null,
      null,
      'Bell pair   ·   100% matches on X and Z',
    ],
  ],
  [
    [
      'Remember A and B?',
      'Each bar shows the chance of a click at A for a different phase setting. The orange dot marks our setting. A tall bar means a high chance. A valley means cancellation.\nStart with no trace of the path left anywhere. A half-cycle shift should move our dot from a peak to a valley.',
      'Shift the wave',
      (s) => (s.w = 1),
      'Chance of A   100%',
    ],
    [
      'A goes dark',
      'Imagine a nearby particle that ends up pointing up for the upper path and down for the lower path. We can now tell which path contributed by checking the particle.\nPredict what happens to the dark detector if we leave that record in place but never look at it.',
      'Record the path',
      (s) => (s.v = 4),
      'Chance of A   0%',
    ],
    [
      'Different endings',
      'Before the record, both paths ended in exactly the same outcome, “A clicks”. Their amplitudes could cancel. Now “A with particle up” and “A with particle down” are distinguishable outcomes.\nEach has probability ¼. When we ignore the particle, we add those two probabilities. There is no cancellation between the records.',
      'Shift again',
      (s) => (s.w = 0),
      'A   ¼ + ¼ = ½',
    ],
    [
      'Still half',
      'Changing the wave setting no longer changes the chance of A. This is decoherence. Information about the path has spread into the surroundings. Nobody has to read it.\nWhat if the two particle states are only partly distinguishable? Let’s leave half of the original interference contrast.',
      'Keep half the contrast',
      (s) => (s.v = 2),
      'Chance of A   50%',
    ],
    [
      'A faded pattern',
      'Look at the distance from the highest peak to the lowest valley. It used to span 0% to 100%. Now it spans 25% to 75%. Half the contrast remains.\nA real device can lose contrast gradually as its surroundings pick up information. That is why engineers work so hard to isolate qubits while still controlling them.',
      null,
      null,
      'Peak   75%       Valley   25%',
    ],
  ],
  [
    [
      'Find the repeat',
      'Look at the three petals. The pale outline marks their starting positions. Rotate the shape a little. Watch the petals and ignore the orange bead.',
      'Turn 40°',
      (s) => (s.turn = 40),
    ],
    [
      'A little further',
      'The petals have moved away from the outline. The bead lets you track how far the shape has turned. If you included the bead in the pattern, how long would it take to get the same view back?',
      'Turn another 40°',
      (s) => (s.turn = 80),
      'Turned   40°',
    ],
    [
      'Almost there',
      'The bead needs a whole turn to come home. But the petals are identical. A different petal can take the place of the first one. Predict whether the next turn will restore the outline.',
      'Turn another 40°',
      (s) => (s.turn = 120),
      'Turned   80°',
    ],
    [
      'Two different clocks',
      'The petals match after 120°. The bead takes 360°. The smallest positive turn that restores a pattern is its rotational period. The same object can give two answers because we chose two different features to observe.\nThis sculpture is an analogy for repetition. It does not run a quantum computation.',
      'Why this matters',
      null,
      'Petals   120°      Bead   360°',
    ],
    [
      'Shor’s idea',
      'In 1994 Peter Shor showed that a quantum computer could efficiently find the prime numbers that multiply to make a given number. His insight connected this question to a repeating pattern in arithmetic.\nThe connection to the earlier rooms is interference. Different contributions can reinforce each other, making a shared pattern visible in measurement statistics.',
      'What can we read?',
    ],
    [
      'One result per run',
      'It is tempting to picture a quantum computer trying everything and then handing us a list of answers. Recall the first room. Each measurement gives a single result. With many qubits, a run yields a string of bits.\nAn algorithm has to arrange the experiment so those limited observations tell us something useful.',
      'What did he build?',
    ],
    [
      'A design on paper',
      'Shor gave an algorithm, a set of instructions a computer could follow. A mathematical result about an ideal computer does not establish how reliably a physical machine can execute those instructions.\nOne faulty operation can spoil a later cancellation. How could a machine catch an error without reading the information we want to protect?',
      null,
      null,
      '1994   /   Peter Shor',
      0,
    ],
  ],
  [
    [
      'Three in a row',
      'Imagine protecting one ordinary bit by writing it three times. The valid messages are 000 and 111. Each blue link says its neighbors agree. If a pair disagrees, the link turns orange.\nStart at 000. Flip just the left bit.',
      'Flip the left one',
      (s) => (s.v = 1),
      '000    agree  ·  agree',
    ],
    [
      'One orange link',
      'The left pair disagrees. The right pair agrees. Under the assumption of one error, only the left bit could have caused this.\nIf we had started at 111, a left flip would give 011. Compare 100 and 011. The same checks locate the error without revealing the original bit.',
      'Flip the middle',
      (s) => (s.v = 2),
      '100    differ  ·  agree',
    ],
    [
      'Two orange links',
      'Start fresh at 000 and flip the middle bit. Both links turn orange. The middle bit is the only one touching both links.\nBut how important was our assumption that only one bit changed? Start fresh and flip the two outer bits instead.',
      'Flip both ends',
      (s) => (s.pattern = [1, 0, 1]),
      '010    differ  ·  differ',
    ],
    [
      'A fooled decoder',
      'Both links still disagree. A device that sees only these checks and assumes a single error will flip the middle bit. That would turn 101 into 111 and silently change the message.\nThe rule works only when the error is within the code’s ability to correct it.',
      'Return to one flip',
      (s) => (s.pattern = null),
      '101    differ  ·  differ',
    ],
    [
      'Fix without reading',
      'With just the middle bit flipped, we can safely undo that change. We needed the two comparisons, never the original value.\nFor a quantum state, reading each qubit separately would reveal the stored value and disturb a superposition. A quantum error check asks only about the relationship.',
      'Fix the middle',
      (s) => (s.v = 0),
      '010    differ  ·  differ',
    ],
    [
      'One logical qubit',
      'A quantum code can spread one state across many physical qubits. The protected unit is a logical qubit. Its parts share a state, so they are not independent copies of the original.\nOur checks would miss a sign reversal with no bit flip. Remember how a single sign changed the detector in room two? Real codes must protect phase as well.',
      null,
      null,
      '000    agree  ·  agree',
    ],
  ],
  [
    [
      'Look for the chip',
      'The golden tower is mostly a refrigerator. The actual processor is the little package at the bottom. Signals travel along the cables to control the qubits and bring measurements back.\nA cable also carries heat from the warm laboratory. How can we keep the connection without warming up the chip?',
      'Find the cold stages',
      (s) => (s.v = 1),
    ],
    [
      'Colder at each plate',
      'Each plate is held at a lower temperature than the one above. Clamping a cable to the plate gives heat a way out before it reaches the next stage.\nThe coldest stage has very little cooling power. Removing most of the heat higher up leaves it with a much smaller job.',
      'See the chip',
      (s) => (s.v = 2),
    ],
    [
      'Two energy levels',
      'In this type of chip a tiny superconducting circuit can occupy distinct energy levels. We use its lowest two as 0 and 1. Heat can supply the energy to jump from one to the other.\nCooling helps the circuit start near 0. Then we deliberately send energy down the cable. Why undo our hard work?',
      'Control a qubit',
    ],
    [
      'A deliberate pulse',
      'A microwave pulse tuned to the energy gap drives a controlled change. Its duration and strength help set how far the qubit moves on the sphere from room one. Its phase helps set the direction.\nA calibrated pulse can leave a qubit sideways. Random thermal disturbances cannot reliably prepare that state.',
      'How do we read it?',
    ],
    [
      'A returning signal',
      'One common readout couples the qubit to a small circuit that resonates at slightly different frequencies for 0 and 1. Send in a weak probe and the returning wave shifts differently in each case.\nElectronics amplify that signal and classify it as a bit. This is a physical way to implement the Measure button you used at the entrance.',
      null,
      null,
      '',
      5,
    ],
  ],
  [
    [
      'What counts?',
      'A physical qubit is a piece of hardware. A logical qubit is information protected by a group of them. A gate is an operation on that information.\nThese three reported experiments answer different questions. As you look at each one, ask what the researchers counted and what they held fixed.',
      'See the memory',
    ],
    [
      'Willow',
      'Google tested bigger grids to protect a stored qubit. Each increase in grid size cut the logical error rate by a factor of about 2.14.\nAdding components also adds places for faults. The interesting result is that the extra protection more than compensated. This was a memory test. Running a program also requires reliable gates.',
      'See a processor',
      (s) => (s.v = 1),
      'Grid size   3 × 3 → 5 × 5 → 7 × 7',
      2,
    ],
    [
      'Nighthawk r2',
      'IBM reported 120 programmable physical qubits. The processor can also reset qubits partway through a circuit.\nWhy reset? A helper qubit can collect one error check, be read, and then be used again for the next check. That changes how much work a fixed set of devices can perform.',
      'See protected qubits',
      (s) => (s.v = 2),
      '120 physical qubits',
      3,
    ],
    [
      'Helios',
      'Quantinuum reported eight logical qubits protected by 30 physical qubits in one experiment. The dots show the 30 physical qubits working together.\nA conventional processor interpreted the error checks while the experiment ran. How fast it can keep up with incoming checks matters alongside the number of qubits.',
      'Try a reliability test',
      (s) => (s.faultCount = 10),
      '30 physical → 8 logical',
      4,
    ],
    [
      'Small errors add up',
      'Try a hypothetical machine. Suppose each operation has an independent 1 in 1,000 chance of a fault. For two operations, the chance that both work is 0.999 × 0.999. Each extra operation adds another factor.\nIncrease the length of the program. Watch the chance of getting through without a single fault.',
      'Compare the results',
      (s) => (s.faultCount = 0),
    ],
    [
      'Ask what was tested',
      'For 1,000 operations, the chance of no faults is about 37%. That does not mean only 37% of answers are right. Some errors are harmless and others can be corrected.\nFor a fair comparison, ask how often each machine solves the same task at the same accuracy, how long it takes, and what resources it needs.',
    ],
  ],
]
function start(s) {
  if (s.id === 3) s.v = 1
  if (s.id === 5) s.v = 2
}
export function enter(id) {
  const s = {
    ...initial(id),
    page: 0,
    history: [],
    explore: false,
    seed: 1 + Math.floor(Math.random() * 4294967000),
  }
  start(s)
  return s
}
function snapshot(s) {
  const { history, ...rest } = s
  return structuredClone(rest)
}
function back(s) {
  if (s.history.length) Object.assign(s, s.history.pop())
}
function openLab(s) {
  s.history.push(snapshot(s))
  Object.assign(s, initial(s.id), { explore: true })
}
export function tour(s, visit) {
  const controls = [],
    actions = []
  const key = (text, run, primary = false) => ({ text, run, primary })
  const advance = () => visit(1)
  if (!s.id) return { ...lesson(s), id: 0, controls: [key('Begin tour', advance, true)] }
  const section = sectionName(s.id)
  const chapter = chapters[s.id]
  if (s.quiz) {
    const l = chapter ? quizView(s, chapter.quiz) : lesson(s)
    controls.push(
      key('Review', () => {
        s.quiz = false
        s.answer = -1
      }),
    )
    if (l.correct)
      controls.push(key(s.id === order.at(-1) ? 'Finish course' : 'Next chapter', advance, true))
    else if (s.answer !== -1) controls.push(key('Try again', () => (s.answer = -1), true))
    return { ...l, title: 'Your turn', section, id: s.id, controls }
  }
  if (chapter) {
    const [title, body] = chapter.pages[s.page]
    if (s.page) controls.push(key('Back', () => s.page--))
    if (s.page + 1 < chapter.pages.length) controls.push(key('Continue', () => s.page++, true))
    else controls.push(key('Try a question', () => (s.quiz = true), true))
    const actions = settings[s.id].map((name, v) => key(name, () => (s.v = v)))
    actions.forEach((a, i) => (a.active = s.v === i))
    if ([31, 32].includes(s.id)) actions.push(key('Rerun', () => s.seed++))
    const readout = figure(s).caption
    return {
      title,
      body,
      section,
      progress: 'Step ' + (s.page + 1) + ' of ' + chapter.pages.length,
      id: s.id,
      actions,
      controls,
      readout,
    }
  }
  if (s.explore) {
    controls.push(
      key('Back to guide', () => back(s)),
      key(s.detail ? 'Overview' : 'Go deeper', () => (s.detail = !s.detail), true),
    )
    return { ...lesson(s), section, id: s.id, controls }
  }
  const pages = steps[s.id]
  const [title, copy, next, apply, display = '', source] = pages[s.page]
  let readout = typeof display === 'function' ? display(s) : display
  const body = typeof copy === 'function' ? copy(s) : copy
  const progress = 'Step ' + (s.page + 1) + ' of ' + pages.length
  if (s.page) controls.push(key('Back', () => back(s)))
  if (next)
    controls.push(
      key(
        next,
        () => {
          s.history.push(snapshot(s))
          apply?.(s)
          s.page++
        },
        true,
      ),
    )
  else {
    actions.push(key('Explore freely', () => openLab(s)))
    controls.push(key('Try a question', () => (s.quiz = true), true))
  }
  let dots, comparison
  if (next && s.compare && s.compare !== 'setup') {
    const { after, a, b } = s.compare
    comparison = [
      ['A · Superposition', a + ' zeros / 100'],
      ['B · Coin mixture', b + ' zeros / 100'],
    ]
    actions.push(
      key('See A', () => (s.mixed = false), !s.mixed),
      key('See B', () => (s.mixed = true), s.mixed),
      key('Rerun', () => compare(s, after)),
    )
    readout = s.mixed
      ? after
        ? 'B   ·   left or right'
        : 'B   ·   up or down'
      : after
        ? 'A   ·   pointing up'
        : 'A   ·   pointing right'
  }
  if (s.faultCount) {
    for (const n of [10, 100, 1000])
      actions.push(key(n + ' gates', () => (s.faultCount = n), n === s.faultCount))
    readout = 'No faults   ' + (100 * noFault(s.faultCount)).toFixed(1) + '%   ·   example only'
  }
  if (s.id === 1 && s.shots.length === 100) {
    dots = s.shots
    actions.unshift(key('Run another 100', () => measure(s, 100)))
  }
  return {
    title,
    section,
    progress,
    id: s.id,
    body,
    readout,
    controls,
    actions,
    dots,
    source,
    comparison,
  }
}

function quizView(s, q) {
  const correct = s.answer === q.correct
  return {
    body: q.body,
    correct,
    actions: q.answers.map((text, i) => ({ text, active: s.answer === i, run: () => (s.answer = i) })),
    readout: s.answer < 0 ? '' : correct ? 'That’s right' : 'Look again',
    explain: s.answer < 0 ? '' : q.reason,
  }
}
export const totalPages = (id) => chapters[id]?.pages.length ?? steps[id]?.length ?? 0
export function seek(id, index) {
  const s = enter(id)
  const target = Math.min(totalPages(id) - 1, Math.max(0, Number.isInteger(index) ? index : 0))
  if (chapters[id]) s.page = target
  else
    for (let i = 0; i < target; i++)
      tour(s, () => {})
        .controls.find((c) => c.primary)
        .run()
  return s
}
// Render the chapter and its sculpture from the same run, even when a reader
// scrolls back over a random measurement or opens it in the guided view.
export function readingPlan(current) {
  const { id } = current
  if (chapters[id])
    return {
      pages: chapters[id].pages,
      at: (i) => ({ ...current, history: [], quiz: false, answer: -1, page: i }),
    }
  const s = structuredClone(current)
  if (s.explore) back(s)
  s.quiz = false
  s.answer = -1
  while (s.page + 1 < totalPages(id))
    tour(s, () => {})
      .controls.find((c) => c.primary)
      .run()
  const timeline = [...s.history, snapshot(s)]
  const pages = timeline.map((step) => {
    const l = tour(step, () => {})
    return [l.title, l.body, l.readout, l.dots, l.comparison]
  })
  return { pages, at: (i) => structuredClone({ ...timeline[i], history: timeline.slice(0, i) }) }
}
export const sections = (id, current = enter(id)) => readingPlan(current).pages
