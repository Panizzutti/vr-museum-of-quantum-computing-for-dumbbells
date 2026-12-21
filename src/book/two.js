export default `# 15 | Two qubits at once | Joint states and tensor products
## Decide what a row means
Name two qubits A and B. We write A first, so 10 means A gave one and B gave zero. Use the same order everywhere, including the labels on the four columns. The state now needs four amplitudes, one each for 00, 01, 10 and 11. Their squared lengths add up to one. In a single run we read one of these four strings.

## Multiply along a joint preparation
If A has amplitudes (a, b) and B has (c, d) and they are prepared independently, their joint amplitudes are (ac, ad, bc, bd). This construction is the tensor product. Think of making a two-by-two table. The choice of row supplies one factor and the choice of column supplies the other. We multiply because both choices are part of the same joint event.

## Work a biased example
Prepare A with amplitudes √3/2 and ½. Its chance of one is ¼. Prepare B pointing right, so both amplitudes are 1/√2. The probability of 10 becomes |½ × 1/√2|² = ⅛. Complete the table. You should get ⅜, ⅜, ⅛, ⅛. Select the corresponding preparation and check your prediction against the columns.

## Ignore one device
Cover B’s display. How often does A show zero? Two distinguishable records begin with zero. Add their probabilities, ⅜ + ⅜ = ¾. This is called a marginal probability. We are discarding part of a measurement record, so there is no interference between 00 and 01. Adding their amplitudes instead would give a probability greater than one.

## Condition on a result
Suppose you look only at trials where B gave one. Their total probability is ⅜ + ⅛ = ½. Of those, the fraction with A equal to one is (⅛)/(½) = ¼. Learning B’s result did not change your prediction for A. Now select the shared pair with only 00 and 11 present. Condition on B giving one again. This time A is certain to give one.

## When multiplication fails
Can the pure state (|00⟩ + |11⟩)/√2 come from independent pure preparations? For ac and bd to be nonzero, every one of a, b, c and d must be nonzero. But then ad and bc cannot vanish. That contradicts the two missing terms. You have just proved this pure state is entangled. The proof required knowing its amplitudes. A classical mixture can imitate its vertical counts.

## The cost of writing it down
Add a third qubit and there are eight strings. Each further qubit doubles the list. A generic pure state of 30 qubits has over a billion complex entries. At sixteen bytes apiece, that dense representation takes 16 GiB. Yet a measurement returns just 30 bits. Some special states have compact descriptions, including independent products. A large list by itself tells us little about the cost of a particular task.
? For the biased product example, what is the probability of A = 0 if you ignore B? | ⅜ | ¾ | 1 | Both 00 and 01 begin with zero. Their probabilities are ⅜ each. Add those two probabilities.

# 16 | A conditional gate | Building an entangled state
## A gate with two wires
Let A be the control and B the target. A controlled X, usually called CNOT, flips B exactly when A is one. On vertical inputs its table reads 00 → 00, 01 → 01, 10 → 11 and 11 → 10. The display follows the familiar order 00, 01, 10, 11. Notice that the last two columns exchange places.

## A switch that runs backward
Inspect that table. Every output appears exactly once. Applying the same gate twice restores every input. Unlike a classical instruction that sets a register to a constant and forgets its previous contents, this operation loses no information. For a superposition we move the entire amplitude with its sign and phase to its new address. We never need to find out which input was present.

## Prepare a Bell pair
Begin in 00 and apply H to A alone. One amplitude goes to 00 and an equally large one to 10. B is still definitely zero. Now apply the controlled flip. The 00 contribution stays still. The 10 contribution moves to 11. Add the surviving terms with their original coefficients and you obtain (|00⟩ + |11⟩)/√2.

## The tempting wrong implementation
What if we read A first and use a normal computer to decide whether to flip B? Vertical results would look perfect. But the measurement leaves a record of the choice. If you disregard that record you have a mixture of 00 and 11. The coherent gate instead preserves the relationship between the contributions. That relationship is testable by undoing the preparation.

## Reverse the experiment
Apply CNOT again. The two amplitudes return to 00 and 10. Now apply H to A. They reinforce at 00 and cancel at 10. With ideal gates the result is 00 every time. For the measured recipe the second CNOT also resets B, but A is randomly up or down. The last H makes its final vertical outcome random. The difference is visible without accessing a record of the earlier measurement.

## The control can feel the target
Prepare B in the left-pointing state (|0⟩ − |1⟩)/√2. Flipping B multiplies its state by −1. With A up, nothing happens. With A down, that minus sign appears. If A began pointing right, the minus sign belongs only to its down contribution, turning right into left. The target ends as it began. Calling one wire the control describes the gate’s table but misses this two-way influence.

## Read the circuit critically
A box drawn across two wires can entangle them, yet it need not do so on every input. CNOT acting on 00 leaves a product state. Acting on a right-pointing control and an up target creates entanglement. Acting on a left-pointing target can change the control while leaving a product. To understand a quantum circuit always carry the input state alongside the drawing.
? After H on A, the two strings present are 00 and 10. Which pair survives CNOT with A controlling B? | 00 and 11 | 01 and 10 | 0 | The zero control leaves 00 unchanged. The one control flips the second bit of 10.

# 17 | A Bell experiment | Correlations and the CHSH game
## A stronger question
Matching colors for a pair of detectors could have come from two copies of a secret instruction sheet. A Bell experiment asks whether one such local plan could explain correlations across several possible questions. Imagine Alice and Bob separated before the questions are chosen. They may plan together beforehand. Each receives one independently chosen fair bit, x or y, and returns a bit without hearing the other question.

## Learn the winning rule
For question pairs 00, 01 and 10, they win if their answers match. For 11, they win if the answers differ. This is the CHSH game. Suppose they always answer zero. That succeeds in the first three cases and fails in the fourth. It earns 75% on average. Can a more ingenious shared plan do better?

## Prove the classical ceiling
Write Alice’s two planned answers as A₀ and A₁ and Bob’s as B₀ and B₁. To win the first three cases we need A₀ = B₀, A₀ = B₁ and A₁ = B₀. Follow the equal signs. All four entries must agree. But the last case requires A₁ and B₁ to differ. Any fixed table loses at least one case. A random mixture of such tables cannot exceed their best average.

## Give the players a Bell pair
Use the state (|00⟩ + |11⟩)/√2. Choose measurement axes in the plane containing the up and right directions. For this state in this plane, the probability of matching at separation δ is cos²(δ/2). One way to see it is to condition on Alice’s answer. Bob’s conditional state points along the same signed direction. The half-angle rule from the sphere then supplies the matching probability.

## Choose four directions
Alice uses 0° for question zero and 90° for one. Bob uses 45° for zero and −45° for one. Three question pairs have axes separated by 45°. Their matching chance is cos²(22.5°), about 85.36%. The last pair differs by 135°. There the desired event is disagreement, with probability 1 − cos²(67.5°). That is exactly the same number.

## Move the settings
The display plots the winning probability for each question pair, with Alice fixed and Bob using the positive and negative angles you select. Try 0°, then 45°, then 90°. Entanglement alone does not choose useful measurement settings. At 45° the four winning probabilities balance. This is the optimal quantum value for this game, although establishing optimality requires a separate bound.

## What was ruled out?
The calculation excludes an explanation by local answer tables with independent question choices. A real test must also handle missed detections, accidental communication and statistical uncertainty. It does not give Alice a way to send a message instantly. Whichever direction she chooses, Bob’s own string is uniformly random. Only after comparing questions and records can they score the game.
? Why can shared random instructions never beat 75% on average? | Too few random bits | Every table loses a case | 1 | Fix all shared randomness first. Each resulting local table loses at least one of the four equally likely cases. Averaging cannot improve the bound.

# 18 | Why copying fails | Overlap, cloning and disturbance
## The photocopier specification
Imagine a machine with two input slots. Put an unknown qubit into the first and a standard blank |0⟩ into the second. Demand two separate copies of the input, ready for independent experiments. The machine must work without being told which state you chose. That last sentence is essential. If you know the recipe for a state, you can often run the recipe twice.

## Two inputs it can copy
For |0⟩ the copier must produce |00⟩. For |1⟩ it must produce |11⟩. CNOT already meets these two demands. In particular you can copy a classical bit encoded in this pair of perfectly distinguishable states. Now test the same machine on |+⟩, the right-pointing state. Write the input including the blank as (|00⟩ + |10⟩)/√2.

## Linearity chooses the answer
A linear machine that meets both promises must output (|00⟩ + |11⟩)/√2 on this third input. Two independent plus states would instead give (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2. Two terms are missing. Try the two output distributions on the display. The proposed copier has made a correlation between systems, which is quite different from producing two independent copies.

## An argument that includes the machine
What if the copier keeps a private memory? Compare inputs |0⟩ and |+⟩. Their overlap magnitude is 1/√2. This is the magnitude of the projection of one state onto the other. The blank and the initial machine are identical in both cases, so the complete inputs have this same overlap. Unitary evolution must preserve it.

## The contradiction
Two perfect output copies would contribute an overlap of (1/√2)² = ½. Any additional final machine states contribute another factor at most one. Giving the machine a private memory therefore makes the final overlap at most ½. It cannot equal the input overlap of approximately 0.707. Describing an apparent measurement as an interaction with a larger apparatus does not remove this obstacle.

## What about approximate copies?
You could measure vertically and prepare two fresh qubits pointing in the direction you saw. This works exactly at the poles. For a right-pointing input you get two ups or two downs. Either output qubit passes a test for right only half the time. This is a useful habit when evaluating a proposed device. Pick a state outside the convenient test set and specify how you would verify it.

## Information can still travel
Take two systems and exchange their states. A blank becomes the original qubit, while the original becomes blank. This swap preserves overlaps because there is still only one copy. The next protocol performs a transfer between distant laboratories using a shared entangled pair and ordinary messages. Look carefully for the step at which the original stops being available.
? You know exactly which gates prepare a state. Does no-cloning prevent running them on two fresh devices? | No | Yes | 0 | The restriction is on universally copying an unknown input. Reusing a known preparation recipe is allowed.

# 19 | Teleportation | Transferring an unknown qubit
## Keep an inventory
Alice has an unknown state |ψ⟩ = a|0⟩ + b|1⟩ on wire S. She also holds wire A, half of a Bell pair. Bob holds the other half, wire B. Their pair was distributed earlier. The goal is for Bob’s physical qubit to end in state |ψ⟩. Nobody needs to learn the numbers a and b. The particles themselves stay in their laboratories.

## Regroup three wires
In order S, A, B, the starting state is (a|000⟩ + a|011⟩ + b|100⟩ + b|111⟩)/√2. Alice applies CNOT from S to A. Only the last two terms change. They become b|110⟩ and b|101⟩. She applies H to S. Each term now produces two terms, one with S equal to zero and one with S equal to one.

## Read a single branch
Collect just the terms in which Alice’s first two bits are 00. The initial a|000⟩ contributes a|000⟩/2. The term b|101⟩ after the controlled flip contributes b|001⟩/2. Together these leave Bob with (a|0⟩ + b|1⟩)/2 before normalization. The squared length is ¼ because |a|² + |b|² = 1. Conditional on 00, Bob already has the desired state.

## Four equally likely cases
Repeat that grouping for the remaining answers. For 01 Bob has the exchanged amplitudes (b, a). For 10 he has (a, −b). For 11 he has (−b, a). Each branch has probability ¼. Select Alice’s two bits on the display. The arrow shows Bob’s state before correction for a real input tilted 60° from up. Notice how the four possibilities balance.

## Two ordinary bits
Alice measures S and A and sends their two results through a normal channel. Bob applies X if her second bit is one, then Z if the first is one. Check 11. Swap (−b, a) to get (a, −b), then reverse the second sign. The result is (a, b). The prescription works for arbitrary complex a and b because it never depended on their values.

## No early message
Before Alice’s message arrives, Bob must average over four equally likely states. Their Bloch vectors cancel and every local measurement gives even odds. He cannot tell which correction to use. The two transmitted bits do not describe the unknown amplitudes. They identify which transformation has to be undone, given the correlations established by the shared Bell pair.

## Audit the resources
Alice’s two qubits now carry ordinary measurement results. The original state is gone from her laboratory and the shared Bell pair has been consumed. Repeating the protocol requires a new pair. An experimental test prepares many known inputs, runs the transfer and probes several output axes. A single correct bit at the end would be weak evidence that the relative phase survived.
? Alice reports 01 in S,A order. Bob has amplitudes (b, a). Which operation restores the input? | Z | X | 1 | The second result tells Bob to exchange the entries. The first is zero so a sign correction is unnecessary.

# 20 | Two bits on one trip | Dense coding and resource accounting
## Reverse the question
Teleportation used ordinary bits and shared entanglement to move a qubit state. Can shared entanglement also help transmit ordinary information? Alice now chooses one of four messages, 00, 01, 10 or 11. She and Bob already share (|00⟩ + |11⟩)/√2. Alice can send her qubit through a physical quantum channel once. Bob will then hold both qubits.

## Four ways to change a pair
For message 00 Alice does nothing. For 01 she applies X to her half, producing (|10⟩ + |01⟩)/√2. For 10 she applies Z, producing (|00⟩ − |11⟩)/√2. For 11 she applies Z followed by X. That exchanges the strings and retains a relative minus sign. A global minus sign would not change the message.

## Where are the two bits?
One distinction is whether the vertical strings have equal bits or unequal bits. The other is whether the two terms add or subtract. Ordinary vertical readings can reveal the first distinction but erase the second. Try comparing messages 00 and 10. Their vertical probabilities agree even though Bob can tell the states apart perfectly with the right joint measurement.

## Decode the parity
After the transmission, Bob applies CNOT from the received qubit to his original one. Equal strings 00 and 11 become 00 and 10, whose second entries are both zero. Unequal strings 01 and 10 become 01 and 11, whose second entries are both one. The second wire now holds the equal-versus-unequal information. The first wire is still in a superposition.

## Decode the sign
If the terms added, the first qubit points right. If they subtracted, it points left, up to a global sign. H maps these two possibilities to 0 and 1 respectively. Bob measures both wires. The display shows the four decoded outcomes. Change Alice’s message and trace which feature changed, the relative sign, the parity or both.

## Count the earlier trip
There is no way to perform this protocol starting with one isolated qubit and no shared resource. Before Alice sent her half, Bob already possessed a physical system entangled with it. Establishing that resource took work. If the same channel also distributed the pair, count that earlier use. The surprising saving applies to the transmission stage when entanglement is already available.

## Explain it without a slogan
A two-dimensional qubit alone has room for only two mutually perpendicular states. The pair has four dimensions. Alice can reach four perpendicular joint states by acting on her half because of the initial entanglement. Bob can read them only after the two halves meet. In both protocols a local view hides information that becomes accessible when the missing resource arrives.
? Messages 00 and 10 have the same vertical counts before decoding. What distinguishes them? | Relative sign | Number of qubits | 0 | The relative minus sign becomes a detectable bit after the controlled flip and H. Both messages use the same physical pair.
`
