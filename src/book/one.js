export default `# 9 | How much evidence? | Shots, uncertainty and bias
## The case of 56 ones
A colleague tries the sideways preparation a hundred times. The screen says 56 ones. She suspects a bad calibration. You try again and get 48. Are you disagreeing? Start by specifying a repeatable procedure. Prepare a fresh qubit, apply exactly the same controls, read it once and record the result. Physicists call one run a shot. The probability p belongs to the procedure. The fraction in your notebook belongs to a particular batch.

## Count the ways
Try four shots with a fair preparation. Write down every possible four-bit record. There are sixteen. Just one is 1111, but six contain two ones. You can put the first one in four positions and the second in three, then divide by two because either one could have been placed first. Each record has probability 1/16. Their totals differ in likelihood because different numbers of records produce each total.

## A window into many runs
The bars show how often different fractions of ones would occur across repeated batches with p = ½. The center is 50%. The horizontal scale always runs from zero to one. Increase the batch size. The bars gather around the center even though every individual shot is just as unpredictable. The display groups nearby fractions together so you can compare batches of different sizes on the same scale.

## Where the square root comes from
Code a single outcome as 0 or 1. Its mean is p. Squaring either possible value leaves it unchanged, so the mean square is also p. Subtract the square of the mean and you have the variance, p(1 − p). Independent variances add. The count from n shots therefore has variance np(1 − p). To get a fraction we divide by n. Its variance divides by n².

## Put a number on surprise
Take the square root to get the standard deviation of the fraction, √[p(1 − p)/n]. For a fair preparation and 100 tries it is 0.05. A count of 56 is 1.2 standard deviations above the predicted mean. Quite ordinary. With 10,000 tries the same fraction would be twelve standard deviations away. The difference in the two reports may look identical on a pie chart. The evidence behind them is very different.

## Spending a measurement budget
A useful planning rule for many independent shots near p = ½ is a rough 95% margin of twice that standard deviation. To halve the margin, quadruple the shots. A margin near one percentage point therefore costs about ten thousand shots. The approximation can be poor near zero, near one or with very small samples. Observing no faults in ten tests gives little reason to claim perfection.

## When more data cannot help
Suppose the readout changes a genuine zero into a one 6% of the time and never makes the opposite mistake. With a fair input, half the runs really are ones and another 0.5 × 0.06 are mislabeled. You approach 53%, increasingly precisely. A useful control is to prepare a known zero and measure it repeatedly. Also compare early and late batches. A drifting instrument breaks the assumption of one stable p.
? You want half the random uncertainty with the same stable preparation. How many independent shots do you need? | Twice as many | Four times as many | 1 | The standard deviation of a fraction scales as one over the square root of the number of shots. Four times the data cuts it in half. Calibration bias can remain.

# 10 | Arrows with phase | Complex numbers and the Born rule
## A number that remembers a turn
Try describing a wave at a single instant by its height. Height zero might mean it is rising or falling. A clock hand resolves the ambiguity. You can record both its horizontal and vertical projections. Write the pair as a + ib. The letter i is a compact instruction for a quarter turn. Two quarter turns point backwards, so i² = −1. A complex number is a practical way to keep track of two real coordinates.

## Length and angle
The arrow 3 + 4i goes three units right and four up. Its length is five by Pythagoras. Reflect it across the horizontal axis to obtain its complex conjugate, 3 − 4i. Multiply the two numbers. The cross terms cancel and you get 9 + 16 = 25. This gives a reliable rule for squared length, even when coordinates are negative.

## A probability from an arrow
Quantum theory assigns an amplitude to each possible outcome. The Born rule says to take its squared length to get the probability. This is a physical rule about observations. The arithmetic alone cannot tell us nature chose it. For amplitudes 3/5 and 4i/5 the probabilities are 9/25 and 16/25. They sum to one, as they must if these are all possible outcomes.

## Turn the second hand
The two arrows on the display each have length ½. Put the orange arrow’s tail at the blue arrow’s tip. The pale arrow runs from the beginning to the end of the journey. Turn orange from 0° to 180°. Each individual length stays fixed. What changes is the length of the sum. At a right angle the squared length is ¼ + ¼. When the arrows point opposite ways the sum vanishes.

## Why ordinary addition fails
Let the angle between the arrows be φ. The second arrow contributes ½ cos φ horizontally and ½ sin φ vertically. Squaring and adding the total coordinates gives (1 + cos φ)/2. Two separate squared lengths would only give ½. The extra term, ½ cos φ, remembers their relative direction. You can predict reinforcement, cancellation and all intermediate values with that one term.

## Which angle is observable?
Rotate both arrows through the same angle. The entire triangle turns rigidly. No length changes. Multiplying all amplitudes of a state by the same unit-length complex number is called changing the global phase. Every subsequent linear gate carries the common factor along, and the final probability ignores it. Rotating just one component changes a relative phase. Gates that bring components together can expose it.

## A calculation to keep
Consider two candidate states with amplitudes (1, i)/√2 and (1, −i)/√2. Both give even odds vertically. A direct sum or difference also has equal squared length in both cases. First turn the second component by −90° by multiplying it by −i. The candidates become (1, 1)/√2 and (1, −1)/√2. H now sends one to 0 and the other to 1. Your choice of question revealed which direction the phase pointed.
? Two contributions each have length ½. They point at right angles. What is the probability from their sum? | ½ | 1 | 0 | The squared length of the diagonal is ¼ + ¼. A probability of one would require the arrows to point in the same direction.

# 11 | Inside the sphere | State vectors and measurement angles
## Learn to read a ket
The symbol |0⟩ names the up state. The brackets tell you that this is a vector, so it can have a direction. Choose coordinates |0⟩ = (1, 0) and |1⟩ = (0, 1), written as columns when multiplying matrices. A general pure qubit is |ψ⟩ = a|0⟩ + b|1⟩. The two entries a and b are the amplitudes you just met. A vertical measurement gives 1 with probability |b|².

## Four numbers become two angles
Two complex entries start with four real coordinates. The condition |a|² + |b|² = 1 removes one freedom. Global phase removes another. We can choose a to be real and nonnegative. Then two angles suffice. The tilt θ determines the two lengths. An angle φ around the vertical axis describes the phase of b relative to a. Together they locate one point on a sphere.

## Why half an angle appears
At the top, we want lengths 1 and 0. At the bottom we want 0 and 1. On a unit circle, cosine and sine make exactly that journey over 90°. Our drawn arrow travels 180° from top to bottom. Using cos(θ/2) for the first length and sin(θ/2) for the second makes the journeys agree. Their squares automatically sum to one.

## Test the geometry
Set the tilt to 60°. The second length is sin 30° = ½. Squaring gives a 25% chance of 1. A tempting answer is one third because 60° is a third of the trip to the bottom. Angles are not probabilities. Now try 120°. The first length has become ½. The two probabilities exchange places. At the equator neither pole is preferred.

## Read the shadow
The height of the point is z = cos θ. The half-angle identity gives P(0) = (1 + z)/2. In words, take the height from −1 to +1 and rescale it into the interval from zero to one. This same rule works for any measurement direction. Project the state arrow onto that direction instead of the vertical axis. A perpendicular arrow gives equal odds.

## Two spheres people confuse
The arrows in the preceding chapter lived in a plane. Each represented one complex amplitude. This Bloch sphere represents a whole qubit at once. Opposite points on this sphere are perfectly distinguishable by measuring along the line through them. Multiplying a state vector by −1, on the other hand, reverses both amplitude arrows together. That leaves its Bloch point unchanged.

## When one answer identifies a state
Suppose a source promises either up or right. Seeing 1 in a vertical measurement rules out up. Seeing 0 leaves both possibilities open. You cannot design a single measurement that always separates these two preparations because their vectors have nonzero overlap. With several independent preparations you can do better. If the source sends right every time, the chance of ten consecutive zeros is just 1/1024.
? A pure state has vertical projection −½. How often do you expect outcome 0? | 75% | 25% | 1 | Add one to the projection and divide by two. The negative height means outcome 1 is favored.

# 12 | Gates in sequence | Matrices, order and reversibility
## A rule for every input
Suppose you know that a gate maps |0⟩ to a vector u and |1⟩ to v. Quantum gates are linear. That means the output for a|0⟩ + b|1⟩ is au + bv. This is why a tiny table of what happens to two inputs is enough to describe the operation on infinitely many superpositions. Put u and v side by side as columns. You have the matrix of the gate.

## Three operations by hand
X exchanges the two basis states. It takes (a, b) to (b, a). Z leaves the first entry alone and changes the sign of the second, giving (a, −b). H, the Hadamard gate, takes (a, b) to (a + b, a − b)/√2. Applying H to (1, 0) creates the equal positive pair. Applying it again gives (2, 0)/2, precisely where we began.

## Follow the arrow
Read the controls in time order from left to right. Start up, apply H, then Z. The arrow ends on the left. Reverse the order. Z acts first on a state whose second entry is zero. Changing the sign of zero does nothing. H then sends the arrow right. Both answers have the same height. A last H would expose the difference in a vertical measurement.

## The rightmost operation
When we write ZH|0⟩, H touches the input first. This is the same convention as f(g(x)). A circuit drawing usually shows time moving from left to right instead. To avoid a sign error, write the vector after each operation. In particular, ZH|0⟩ and HZ|0⟩ mean different things. Operations whose order can be exchanged without changing the product are said to commute.

## Why the normalization works
Take the squared lengths of a + b and a − b. Their interference terms have opposite signs. Adding the two cancels those terms, leaving 2|a|² + 2|b|². The factor 1/√2 in H restores unit total probability. More generally, a unitary matrix has perpendicular columns of length one. Such a gate preserves lengths and overlaps for every input, including inputs you have never tried.

## Running a circuit backward
A unitary has an inverse obtained by transposing the matrix and conjugating its entries. X, Z and H each happen to undo themselves. To undo H followed by Z, first undo Z and then undo H. Starting at the final arrow and repeating the original time order may lead somewhere else. This is the same reason you take off your shoes before removing your socks.

## Where reversibility ends
Measure the right and left states vertically and throw away the result. In both cases the remaining qubit is the same even mixture. There is no operation on that qubit alone that can tell which input was used. A measurement apparatus and its environment can hold information that a description of the qubit has lost. This distinction between isolated gates and open devices will recur throughout the course.
? Starting at 0, which time order leaves the arrow pointing left? | H then Z | Z then H | 0 | H creates equal amplitudes. Z then reverses only the second one. If Z acts first it has no second component to change.

# 13 | Three ways to look | Bases and state tomography
## Ask what you want to learn
A vertical measurement tells you about the height of a Bloch arrow. An entire circle of arrows can share that height. If the source reliably prepares the same unknown qubit over and over, can we recover the whole arrow? We need its shadows along three independent directions. The standard choices are called X, Y and Z. Here these letters name measurement axes.

## A basis is a pair of alternatives
The two poles of one axis form a basis. For Z they are |0⟩ and |1⟩. For X they are (|0⟩ + |1⟩)/√2 and (|0⟩ − |1⟩)/√2, often called plus and minus. For Y the relative factors are i and −i. Every state can be written as a combination of either pair. Measuring in one basis asks how much of the state lies along each of its two alternatives.

## A measurement built from gates
Suppose the hardware reads only vertically. For X, apply H first. It sends plus to up and minus to down. For Y, first multiply the second amplitude by −i, then use H. The positive Y state becomes plus after that first step. We have changed the effective question by changing the state just before a fixed detector. This is the principle behind many measurement circuits.

## Reconstruct this source
The display holds one preparation fixed. Select X, Y and Z in turn. Their positive-outcome probabilities are 80%, 90% and 50%. Turn each probability into a coordinate by doubling it and subtracting one. The result is (0.6, 0.8, 0). Its length is √(0.36 + 0.64) = 1. The source is on the equator, pointing between X and Y.

## Expectation is a weighted vote
Give a positive result the score +1 and a negative result −1. A hundred X measurements with 80 positive scores and 20 negative scores have a mean of 0.6. This mean estimates an expectation value. No individual measurement returned 0.6. Expectation values are useful because they turn measurement records into coordinates that can be added and compared.

## Why fresh copies matter
Start with a pure right-pointing qubit and measure vertically. The state you now hold points up or down. If you ask it the X question, you get a random answer. That tells you about the state after the first measurement. To reconstruct the original source, send different freshly prepared batches through the different measurement arrangements. The process is called state tomography.

## A statistical trap
Finite counts can give estimated coordinates (0.64, 0.81, 0.04). Their squared length exceeds one. A state outside the sphere would predict a probability above one along some direction. The estimate is inconsistent with a physical state. A careful reconstruction fits the observed counts under the physical constraints and reports uncertainty. More shots can shrink statistical errors, but an incorrectly rotated measurement axis needs calibration.
? A detector reports the positive X result in 30% of trials. What is the estimated X coordinate? | 0.30 | −0.40 | 1 | Assign +1 to 30% and −1 to 70%. Their weighted mean is 0.30 − 0.70 = −0.40.

# 14 | Mixed states | Density matrices and purity
## Different recipes, same statistics
Prepare up half the time and down half the time. A friend instead chooses right or left equally often. Each of you discards the choice. Can a colleague distinguish the resulting qubits? Along any measurement direction, opposite arrows have opposite projections. Their average vanishes. Every axis therefore gives even odds for both recipes. Even full tomography of the qubit alone cannot reveal which recipe was used.

## Move inside the ball
To describe a statistical mixture, take the weighted average of its Bloch arrows. Mixing up with down in weights ¾ and ¼ gives height ½. The point now lies inside the sphere. Its length records how strongly the state can favor some outcome. The longest possible projection equals the length of the arrow, so the best possible positive probability here is ¾.

## The object behind the picture
For pure amplitudes a and b, arrange four numbers in a square. The top row is |a|² and a times the conjugate of b. The bottom row is b times the conjugate of a and |b|². This is the density matrix ρ. Its diagonal gives vertical probabilities. The off-diagonal entries retain the relative phase that can affect another measurement. To mix preparations, average these matrices with the preparation weights.

## Calculate a contrast
A right-pointing pure state has four entries all equal to ½. A left-pointing one has the same diagonal and two off-diagonal entries of −½. Mix them equally and the off-diagonal terms vanish. The diagonal stays at ½, ½. Compare this to a single right-pointing preparation. The two matrices agree vertically, but H converts the off-diagonal difference into different vertical probabilities.

## A ruler for mixedness
Purity is the sum of the diagonal entries of ρ². For a qubit it equals (1 + r²)/2 where r is the length of its Bloch vector. Pure states have purity one. The central mixture has purity ½. On the display, vary the fraction of up preparations. A 75% up mixture has r = ½ and purity 0.625. Purity is not itself the probability of getting up.

## Can a gate purify?
An isolated qubit gate rotates the Bloch ball. Rotations preserve the distance to the center. This explains why no sequence of ideal one-qubit gates can produce a pure starting state from the central mixture. To reset a device one can couple it to a cold environment, or measure and conditionally flip the measured state. Either option exchanges information with something outside the qubit.

## The missing record
A qubit can also look mixed because it is entangled with another system. If we keep only one member of a Bell pair, its point is at the center. The pair as a whole can still have a perfectly definite pure state. This is a warning against treating every mixed state as mere uncertainty about a hidden local preparation. What is accessible depends on which systems we can examine together.
? Can an ideal gate on a single qubit move the center of the Bloch ball to the surface? | Yes | No | 1 | The gate preserves vector length. A reset needs some other resource, such as a measurement record or a cold environment.
`
