// The third field is the stable exhibit ID, independent of the reading order.
export const glossary = [
  [
    'Amplitude',
    'A complex number attached to a possible outcome. Add amplitudes for indistinguishable paths to that outcome, then square the length to get its probability.',
    10,
  ],
  [
    'Basis',
    'A set of perpendicular unit vectors that spans the state space. Changing the measurement basis changes the question you ask the qubit.',
    13,
  ],
  [
    'Bell pair',
    'Two qubits in a maximally entangled state. Each qubit alone gives random results, yet comparing the two records can reveal very strong correlations.',
    3,
  ],
  [
    'Bloch sphere',
    'A picture of one qubit. Pure states lie on its surface. The center represents a completely mixed state.',
    11,
  ],
  [
    'Born rule',
    'The probability of a measurement outcome equals the squared magnitude of its amplitude in the measurement basis.',
    10,
  ],
  [
    'Circuit',
    'An ordered set of instructions for preparing, transforming and measuring qubits. Lines in a circuit diagram track qubits through time.',
    22,
  ],
  [
    'Decoherence',
    'Loss of interference as information about the alternatives spreads into the environment. Even an unread record can change what you see.',
    4,
  ],
  [
    'Density matrix',
    'A table that predicts measurement statistics for pure or mixed states. Its diagonal gives outcome probabilities in the chosen basis.',
    14,
  ],
  [
    'Entanglement',
    'A shared state that cannot be described by assigning separate states to each part, even if you allow a random choice of such assignments.',
    3,
  ],
  [
    'Gate',
    'A reversible operation on one or more qubits in an ideal circuit. The order of gates can change the outcome.',
    12,
  ],
  [
    'Ground state',
    'A state with the lowest allowed energy for a given physical system. Several different states can share this energy.',
    26,
  ],
  [
    'Hadamard gate (H)',
    'A gate that swaps up with right and down with left on the Bloch sphere. Applying it twice brings any qubit back to its starting state.',
    1,
  ],
  [
    'Hamiltonian',
    'The operator representing energy. It also tells you how an isolated system changes with time.',
    23,
  ],
  [
    'Interference',
    'When amplitudes combine, their relative directions matter. Opposite contributions can cancel, leaving an outcome with zero probability.',
    2,
  ],
  [
    'Logical qubit',
    'One protected unit of quantum information encoded across several physical qubits. Repeated checks help locate errors without reading the stored value.',
    6,
  ],
  [
    'Measurement',
    'An operation that produces a classical result. For an ideal projective measurement, repeating the same measurement immediately gives the same answer.',
    1,
  ],
  [
    'Observable',
    'A measurable quantity represented by a Hermitian matrix. Its eigenvalues are the possible results of an ideal measurement.',
    25,
  ],
  [
    'Phase',
    'The angle of a complex amplitude. Turning all amplitudes together has no observable effect. Turning one relative to another can change interference.',
    10,
  ],
  [
    'Qubit',
    'A quantum system with two basis states. It can be prepared in a superposition, although a single measurement in that basis still gives just one of two outcomes.',
    1,
  ],
  [
    'Shot',
    'One execution of the experiment, including preparation and readout. Repeating shots lets you estimate the probabilities.',
    9,
  ],
  [
    'Superposition',
    'A weighted sum of basis states with complex amplitudes. The relative phase can affect a later measurement, even when the starting probabilities match a coin toss.',
    1,
  ],
  [
    'Tensor product',
    'The rule for combining spaces of quantum states. For independent preparations, multiply the two component amplitudes to get each joint amplitude.',
    15,
  ],
  [
    'Tomography',
    'Reconstructing a state from measurements of many identically prepared systems in several bases.',
    13,
  ],
  [
    'Unitary',
    'A linear transformation that preserves lengths and inner products. Its inverse undoes the operation on every input.',
    12,
  ],
]
