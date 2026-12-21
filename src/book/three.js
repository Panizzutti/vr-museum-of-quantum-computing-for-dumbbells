export default `# 21 | A reversible computer | Logic, workspace and cleanup
## What went missing?
Take two ordinary input bits and compute AND. The answer is one only for 11. If the answer is zero, the input could have been 00, 01 or 10. A closed quantum gate cannot send these three distinguishable inputs to one identical output. It would shrink the distance between them to zero. To understand how an ordinary calculation fits inside a quantum circuit, make an inventory of everything the device keeps.

## Keep the question
Add a third wire t. Leave the two input wires a and b alone. Flip t exactly when a and b are both one. With t initially zero, that writes AND into t. For t initially one, it writes the opposite. This operation is called a Toffoli gate. With all eight input combinations included, every output has a unique predecessor. Apply the operation a second time and the first flip is undone.

## Walk through the table
The display gives one column to each three-bit string in numerical order. Select an input. For 100 the second control is zero, so nothing moves. For 110 both are one and the last bit changes to give 111. For 111 it changes back. On a superposition the corresponding amplitudes exchange places. There is no need to measure either control.

## A temporary note
Suppose you want to calculate whether three inputs a, b and c are all one. Reserve a clean work bit w and an output t, both zero. Write AND(a,b) into w. Then use w and c to control a flip of t. The answer is correct. But the work bit still remembers whether the first two inputs were both one. Does that matter if we never intend to read it?

## A record can destroy interference
Imagine two branches that should later cancel at a common output. One has w equal to zero and the other has w equal to one. The complete endings differ. As with the particle that recorded a photon path, ignoring w does not restore cancellation. The workspace may still be entangled with the branch information. A correct table of classical outputs is an incomplete test of a coherent circuit.

## Erase by reversing
Apply the first Toffoli again, using the intact a and b to undo the change in w. The output t stays untouched. For each input separately w returns to zero. By linearity this is also true for every superposition. This practice is called uncomputation. It spends an extra gate to make a workspace qubit reusable and remove the record it carried.

## A design trade
Keeping all intermediate values may save operations but demands more clean wires. Recomputing values can save wires while making the circuit longer. On a real processor both have costs. When reading a circuit diagram, mark where every temporary wire begins, what it becomes correlated with and when it is returned to a known state.
? You computed a temporary AND and used it to write the answer elsewhere. How can you clean the temporary wire coherently? | Undo its calculation | Measure and forget it | 0 | Run the computation backward with the original inputs intact. Measurement can leave a record in the environment.

# 22 | Running a circuit | Scheduling, routing and cost
## Gates have addresses
A diagram has horizontal wires and time moves to the right. A logical wire is a name in a program. A physical qubit is a particular device. Compiling a circuit includes choosing which device holds each logical state, replacing ideal gates with available ones and ordering the operations so they can be executed. A beautiful short diagram can become surprisingly long at this stage.

## How long is a program?
Imagine applying H to five independent qubits. The gate count is five. With independent controls and equal durations they can run in one layer, so their depth is one. Now use one qubit as the target of five successive operations. Even if the count stays five, the depth can become five. Real durations and restrictions on simultaneous control can make two circuits of equal depth take different times.

## A line of devices
Number six physical positions from one to six. Only neighboring devices can interact directly. Logical A starts at position one. Select the location of B on the display. The glowing links mark the shortest path. For a separation of d links, moving A toward B until they are adjacent takes d − 1 exchanges. Now the requested two-qubit gate can run.

## Build one exchange
A SWAP can be made from three controlled flips. Start with bits 1 and 0. Flip the second using the first, then the first using the second, then the second using the first. The successive strings are 11, 01 and 01. Try the same on 00, 01 and 11. Every basis string is exchanged with no extra phase, so the sequence also swaps arbitrary quantum states.

## Count the price
Take the endpoints. Five links separate them. Four exchanges put the states next to each other. In this gate model that costs twelve controlled flips, before the one you originally requested. Returning everything to its initial location costs another twelve. A clever compiler can instead track the new addresses. The logical answer does not care which physical wire finally carries it if the readout labels are updated.

## A local simplification
Two adjacent H gates on the same wire undo each other. A compiler can remove them. If a Z lies between them, the simplification is different. H followed by Z and H has the same action as X. Check its effect on up and down and retain the signs. If a controlled operation touches the wire in between, moving a gate past it needs a separate proof.

## What to report
For a reproducible comparison, report the logical circuit, the allowed connections, the native gates, the compiled two-qubit count, depth and number of repetitions. State whether input preparation and final measurement were included. A circuit can become shorter by one metric and worse by another. Hardware with slow but accurate interactions might reward different choices from hardware with fast, noisier ones.
? A and B are three links apart. How many neighbor exchanges move A next to B? | Three | Two | 1 | Each exchange shortens the separation by one. Stop when one link remains. Two exchanges cost six controlled flips in this model.

# 23 | A quantum clock | Energy and time evolution
## State versus motion
A state says what outcomes are likely now. To predict them later, we also need the rule for motion. In quantum mechanics an operator called the Hamiltonian represents energy and generates time evolution. Start with a two-level system whose up and down states have definite energies E₀ and E₁. Leave it undisturbed for a time t. What changes if we do absolutely nothing?

## Separate clocks
Each energy component acquires a phase. The angle in radians is −Et/ℏ, where ℏ is the reduced Planck constant. You can picture one hand per component. If we start entirely in the lower level, there is only one hand. Its turn is a global phase. All measurement probabilities are unchanged. This is the operational meaning of calling an energy eigenstate stationary.

## The gap sets the rate
Prepare the right-pointing state with equal components. Now the two hands turn at different rates. Subtract the angles. Their difference depends only on the gap E₁ − E₀. Adding the same constant to both energies speeds up both hands equally and changes no observation. A larger gap makes the relative angle accumulate faster.

## Make the clock readable
A vertical measurement still gives 50% at all times. Neither component has changed length. Apply H before reading to detect the horizontal projection. At time zero the arrow points right and the result is 0. After half a period it points left and gives 1. After a whole period it returns. Separating two mixing operations by a waiting time turns phase into an observable signal.

## Read the dial
The display uses time in fractions of a full period. The viewing direction is chosen so that the increasing angle follows the marked dial. A quarter period brings the horizontal projection to zero. The chance of outcome 0 after H is then ½. Use the controls to predict a sequence of probabilities as the waiting time grows. Can you distinguish a quarter period from three quarters using this one measurement?

## Resolve an ambiguity
The X projection is the same at those two times. The Y projections have opposite signs. An extra set of trials measured along Y tells you which side of the circle the state occupies. Similarly, if you sample only once per full period the dial always seems still. What you can infer depends on the times and directions you choose to measure.

## From clocks to devices
A model of a material specifies how its components interact and therefore which states have definite energy. A possible quantum simulation prepares a state, approximates its evolution under that model, then measures a particular observable. You must still show that the modeled Hamiltonian is relevant, the initial state is accessible and the readout answers a physical question.
? Add the same energy to both levels. What happens to the period of the measured oscillation? | It stays fixed | It gets shorter | 0 | Both phases acquire the same extra turn. The gap, and therefore the relative phase rate, is unchanged.

# 24 | Simulating motion | Small steps and systematic error
## Two influences at once
Think of a qubit acted on by two steady fields. One alone would turn its arrow around the X axis. The other alone would turn it around Z. The joint motion is a rotation about a tilted axis. Hardware may offer precise rotations about each individual axis but no direct instruction for the combined turn. How well can a sequence of available operations imitate the missing one?

## A concrete target
Begin at the north pole. Choose a duration in which each field alone would rotate by 90°. The two perpendicular rotation rates combine like the legs of a triangle. The joint axis is halfway between X and Z and the joint angle is 90° times √2. Its final height is (1 + cos(π/√2))/2, about 0.197. The chance of reading up is therefore about 0.599.

## Try one large step
First rotate by 90° about X, then by 90° about Z. The first turn brings the pole to the equator. The second keeps it on the equator. The final height is zero, so the chance of up is ½. With one large step our prediction misses by almost ten percentage points. Even a perfect physical machine would make this particular modeling error.

## Interleave the turns
Divide each rotation into n equal pieces. Alternate X then Z for n rounds. Each field still contributes 90° in total. The difference is that neither gets very far ahead of the other. The blue column shows the target, the orange column the approximation. Compare one, two, four and sixteen slices. Watch the readout for small residual differences.

## Why slicing helps
For a short time interval the first change caused by each field is proportional to the interval. The effect of one change on the next is proportional to the interval squared. Dividing a fixed duration into n slices makes those local discrepancies roughly n² times smaller, while adding n of them. A first-order product formula can therefore have total state error of order 1/n. Some individual measurements converge faster.

## Beware a successful test
The height may be almost correct even when the horizontal direction is wrong. Compare X and Y predictions too. You can also reverse the order of the slices. For a more symmetric approximation, take half an X turn, a full Z turn and half an X turn per slice. The leading ordering errors can cancel, at a cost in control operations.

## Choose a step count
Finer slicing reduces the mathematical approximation error. It increases the number of imperfect physical gates. More shots reduce sampling fluctuations but remove neither of these effects. A responsible experiment varies slice count and shot count separately and checks a small system whose solution is known. Agreement at one lucky setting can conceal two errors with opposite signs.
? The one-slice approximation is biased even with perfect gates. Will infinitely many shots fix that bias? | Yes | No | 1 | Repetition estimates the probability of the circuit you actually ran. You need a better circuit approximation to change that probability.

# 25 | Measuring an energy | Observables and shot allocation
## Give a measurement a score
An observable is a quantity defined by possible measurement values and the states associated with them. A Z measurement gives an up or down result. Assign +1 to up and −1 to down. The mean score is the Z expectation. We will estimate the energy of a small model using just these scores in two measurement directions.

## Define the model
Take the energy operator 0.6 Z + 0.8 X, in arbitrary energy units. The numbers tell us how heavily to weight the two directions. An expectation of a sum is the sum of the expectations. That fact lets us split an energy estimate into experiments we already know how to perform. The two measurements do not need to be possible on the same individual copy.

## Two batches
Prepare an identical state before every trial. In one batch read Z. In the other apply H and then read Z, which effectively reads X. Suppose 80 of 100 vertical results are positive and 90 of 100 horizontal results are positive. Their means are 0.6 and 0.8. The energy estimate is 0.6 × 0.6 + 0.8 × 0.8 = 1.

## The display
Change the arrow’s tilt in the XZ plane. Its projections are z = cos θ and x = sin θ. The columns show the two signed contributions to energy, with a bright line for zero. A column below the line lowers the total. At the north pole the Z contribution is 0.6 and the X contribution vanishes. At the south pole the total is −0.6. Is that the lowest possible value?

## A geometric bound
The energy is a dot product of the state arrow with a unit direction (0.8, 0, 0.6). Its largest possible value is one, with the arrows aligned. Reverse the state and it becomes −1. No physical state can do better because no Bloch vector is longer than one. In a larger system we often know how to evaluate a proposed state without knowing which state minimizes the energy.

## Make shots count
A score taking values +1 or −1 always has square one. If its mean is m, its variance is 1 − m². With independent batches, the variance of our estimate is 0.36(1 − z²)/nZ + 0.64(1 − x²)/nX. Spending shots equally can be wasteful. A nearly certain term needs fewer repetitions than an unpredictable term of comparable weight.

## Check the estimate
Finite samples of X and Z can fluctuate in different directions. Their combined estimate can fall slightly below the exact minimum even though no real state has such an energy. Report an uncertainty and rerun a promising result on fresh trials. The observed energy estimate, the expectation in the prepared state and the true minimum of the model are three different quantities.
? All vertical scores are +1 on a perfect up preparation. Which term still needs repeated shots? | X | Z | 0 | The horizontal reading is random on an up state. Its mean is zero, but a finite batch still fluctuates.

# 26 | Searching for a ground state | A variational experiment
## An adjustable preparation
Suppose we can turn one dial to prepare any real qubit state on the XZ circle. The dial angle θ gives coordinates (sin θ, 0, cos θ). This family of trial states is called an ansatz. Our objective is the lowest expected energy of the model 0.6 Z + 0.8 X. We can evaluate a dial setting using the two batches of measurements from the previous chapter.

## A classical outer loop
A conventional program picks an angle and requests an energy. The quantum device prepares and measures many fresh copies. The program combines the data and chooses the next angle. The quantum system need not maintain a single state throughout the entire search. It has to reproduce the requested state reliably on each individual trial. This is the division of labor in a variational quantum eigensolver.

## Read the landscape
The curve shows E(θ) = 0.6 cos θ + 0.8 sin θ across a full turn. The marker is your candidate. Start at 0°, then try 180°. The energy drops from 0.6 to −0.6. Continue toward 270°. The value is lower again, but the minimum lies between those settings. Select 233° to approach the point opposite the energy direction.

## Why variational estimates work
Imagine writing a trial state in the basis of exact energy states. A perfect energy measurement would return one of the model’s allowed energies. Their probabilities are nonnegative and sum to one. The mean is therefore a weighted average that cannot lie below the smallest allowed energy. Equality requires the state to live entirely among the lowest-energy states. This is the variational principle.

## A family that misses
Imagine your dial is restricted to 0° through 180°. The X coordinate is never negative. The best setting in that interval is 180°, giving −0.6. Even a flawless optimizer with unlimited precision cannot reach −1. This is an error in the choice of family. A more expressive circuit might help but can need more gates and more parameters to tune.

## Optimize without fooling yourself
Suppose you test 100 angles whose actual energies are similar. The lowest observed number is especially likely to include a favorable statistical fluctuation. Repeating just that setting on independent shots is a simple check. On a real device, changing calibrations can also shift the landscape over time. Interleave a known reference measurement to detect such drift.

## What this example earns
Here a pencil calculation beats the entire experiment. That is deliberate. You can independently inspect every stage, from preparation through measurement to the optimizer’s choice. For a much larger model, a credible claim of advantage must account for the measurements per energy, the number of parameter settings, the state family, the desired precision and the best conventional alternatives.
? A perfect optimizer cannot get below −0.6 because the trial family excludes the desired state. What should change first? | The number of shots | The state family | 1 | More precise estimates cannot reach an absent candidate. Extend the allowed preparations and test the cost of the new controls.

# 27 | What counts as an advantage? | Evidence, cost and verification
## Start with the output
Compare three requests. Predict one average magnetization. Generate samples from a distribution of spin readings. Print the complete quantum state. The same physical system appears in all three, but their output sizes and verification methods differ. A fast experiment for the second request need not answer the first at useful precision. The third may demand more storage than the entire apparatus can provide.

## A misleading memory estimate
A dense simulator stores two complex numbers per qubit only for independent states. In the general case it may need 2ⁿ complex entries. At sixteen bytes per entry, 20 qubits take 16 MiB and 30 take 16 GiB. Increase the display by ten qubits. The count of entries multiplies by 1,024. The chart uses a logarithmic height so each equal increase represents the same multiplication.

## Structure matters
A string of independent single-qubit gates keeps an initially independent state as a product. You can update one pair of amplitudes per wire. Other circuits admit efficient descriptions even with substantial entanglement. For example, circuits built from a restricted set including H, a quarter-phase gate and CNOT on standard basis inputs can be simulated by tracking relationships called stabilizers. The full dense list can be an extravagant baseline.

## Time the complete job
A processor might take one microsecond per run but need a million independent runs. That is already a second of device time before preparation, resets, communication and analysis. If compilation takes a minute and the circuit is used once, that minute matters. If it is reused a million times, say how you amortized it. Report both the latency of a first answer and the throughput of repeated jobs.

## Can we check the answer?
For a simulation, compare small instances with direct calculations and check conserved quantities at larger scales. For a sample generator, select statistical tests before seeing the results. Matching one easy average is weak evidence that the full distribution is correct. In an experiment involving noise, record how many trials were discarded and why. A filtered result can hide a tiny success probability.

## Compare like with like
If one method returns an approximate answer, allow the other the same tolerance. Compare energy, elapsed time or monetary cost on a stated workload. Avoid switching metrics midway. Ask how the conclusion would change if a classical algorithm exploited the same symmetry or if state preparation had to be repeated for each query. A useful speed comparison identifies a specific task and its full resource bill.

## A claim you can audit
Write down a target output, a tolerance, a success probability, a verification method and two complete execution plans. Now identify which quantities were measured and which were projected. You can often detect a missing assumption without knowing which method will ultimately win. The last part of the course applies these questions to the devices that perform the operations.
? Adding ten qubits multiplies the dense vector by 1,024. Does every simulation need that much more memory? | No | Yes | 0 | A circuit with independent qubits can update a compact product description. The dense representation is only one possible method.
`
