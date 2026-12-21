export default `# 28 | Protecting a sign | Phase errors and parity checks
## A fault the lamps miss
Take the three-qubit state a|000⟩ + b|111⟩. The two agreement checks from the preceding room both say the neighbors agree. Apply Z to the first qubit. The state becomes a|000⟩ − b|111⟩. Neither vertical string changed. Every agreement check gives exactly the same message. Yet a later interference experiment can distinguish the two signs.

## Turn the problem sideways
Recall that H exchanges the vertical and horizontal axes. Label the right and left directions plus and minus. A Z error turns plus into minus and minus into plus. In that basis the invisible phase error acts like the very ordinary bit flip we already know how to locate. This is a general design strategy. Change the question to one in which the error leaves a trace.

## Encode in a different basis
Begin with the original repetition encoding and apply H to all three physical qubits. The result is a|+++⟩ + b|−−−⟩. Both terms have agreeing neighbors in the horizontal basis. A Z fault on the middle wire changes the two strings to +−+ and −+−. Look at their neighbor comparisons. Each term gives the same two disagreements, independently of a and b.

## Inspect the links
The display follows the plus branch for clarity. Orange sites have their sign reversed relative to the starting branch. Try faults at the ends and in the middle. Both branches of the encoded state always give the same link readings for the same single fault. This shared pattern of check results is the error syndrome. It can identify a correction without exposing which logical branch is present.

## Use a helper
To gather a vertical comparison, prepare a helper in zero. Use the first data bit to control a flip of the helper, then do the same with the second. Equal bits leave the helper zero. Unequal bits leave it one. Only the helper is measured. For horizontal comparisons, rotate the data into the vertical basis for the check and rotate back. The circuit must avoid leaking either individual value.

## Why one trick is insufficient
The sideways code protects against one Z error, but now an X on a single site gives the minus branch a relative sign. We have traded one blind spot for another. Protecting arbitrary quantum information requires checks for both kinds of disturbance. Their design must let us collect the checks together without measuring incompatible properties of the stored logical state.

## Test your intuition
The operators ZZ and XX on a pair of sites can be checked together. On each individual site reversing the order of X and Z contributes a minus sign. Doing it on two sites contributes two minus signs, whose product is positive. The overall checks commute. On larger grids the placement of checks is chosen so that the overlaps work out in this way.
? Why can a helper report disagreement without revealing the encoded branch? | Both branches give the same check | It guesses the branch | 0 | Both branches leave the helper in the same definite check state. The helper has no branch information to carry away.

# 29 | Repeating a check | Time, distance and thresholds
## A noisy witness
In the last room we trusted the check itself. In real hardware the helper can be prepared incorrectly, a coupling can fail or the reading can be mislabeled. Suppose both neighbor checks normally return zero. At one instant the left check reports one, then immediately returns to zero. A persistent flip of the left data site would have changed later rounds too.

## Read the time direction
The display shows rounds from left to right with one row per check. Try a data fault, then a readout fault. In the first example the upper row changes and stays changed. In the second one isolated reading differs. The transitions between successive rounds are particularly informative. A single faulty reading creates two transitions at adjacent times, assuming clean observations on either side.

## Find the simplest explanation
Two data errors separated by one round can imitate a single measurement error. A decoder uses a model of which events are likely to choose a correction. With independent rare faults and similar rates, a one-fault explanation may be much more plausible than a two-fault explanation. If several errors share a cause, a simple count can mislead. The noise model belongs in the experiment report.

## What distance measures
A code’s distance d is the smallest number of physical sites on which an undetectable operation can act while changing the logical information. In the ideal code model it guarantees correction of up to floor((d − 1)/2) arbitrary site errors. At distance three that is one. At distance five it is two. A larger pattern might still be correctable, but there is no blanket guarantee.

## Why the factor of two?
Imagine two candidate errors with the same syndrome, each affecting at most t sites. Undoing one after the other affects at most 2t sites. If the two choices differ by a harmful logical operation, its weight must be at least d. Choosing 2t less than d rules this out. The syndrome need not tell us exactly what happened. It needs to narrow the choices enough to preserve the same logical information.

## An engineering threshold
Increasing the code size adds checks and therefore more opportunities for physical faults. Below a suitable threshold for a particular noise model and correction procedure, the extra protection can outweigh those new faults. Above it, making the code larger may make things worse. A threshold is a property of a set of assumptions and procedures. There is no single percentage that settles every machine.

## A credible scaling plot
Look for several distances tested under comparable conditions, the number of repeated rounds, how failures were counted and whether decoding happened during the experiment. A memory that survives repeated checks is an important achievement. Adding a computation requires logical gates, reliable preparation and readout, plus a schedule that keeps faults from spreading through the checks themselves.
? A check disagrees for just one round. Which single fault could explain that trace? | A persistent flip | A bad reading | 1 | A faulty reading produces a short pulse. A persistent flip would continue to affect later checks in this simplified model.

# 30 | A chain of ions | Motion as a shared resource
## Change the hardware
In the refrigerator, a qubit was a circuit made on a chip. Here it is a charged atom. An ion has internal energy levels that can serve as the two reference states. Electric fields can hold a charged particle in a trap. Several confined ions repel one another. Under appropriate confinement they settle into a line, separated by the balance of trapping forces and mutual repulsion.

## One object, two jobs
Distinguish the internal state of an ion from the motion of the chain. The internal state stores a qubit. The motion can help two ions interact. Cooling reduces the random motion that would otherwise interfere with precise control. Calling an ion cold refers to its motional state. The surrounding apparatus has very different temperature requirements from a superconducting refrigerator.

## Watch a normal mode
The glowing sites exaggerate tiny displacements. In one mode all the ions move together. In another the outer ions approach and recede while the middle one hardly moves. A normal mode is a coordinated pattern with a characteristic frequency. The motion of a chain can be decomposed into such patterns. Selecting a frequency gives an experimenter a handle on collective motion.

## Couple spin to motion
In one family of gates, carefully chosen light fields exert a force that depends on the internal states of two selected ions. The shared motion then follows different paths for different internal components. When the pulse sequence closes those paths, the motion can return to its starting condition while the internal components acquire different phases. A suitable phase pattern produces entanglement.

## The path must close
Suppose two internal components finish with distinguishable motional states. The motion now records which component was present. Ignoring that motion reduces interference in the qubits. This is the same logic as the path-recording particle earlier in the course. Precise timing, stable control fields and knowledge of the mode frequencies all matter for closing the paths.

## Bright or dark
A common readout shines light that one internal state scatters many times while the other stays comparatively dark. Count the detected photons during a chosen time window. A threshold on the count classifies the outcome. Longer collection can distinguish a faint signal from background more clearly, until other effects, such as a change of state during readout, begin to matter.

## What happens as the chain grows?
More ions bring more collective frequencies to distinguish. Engineers can use separate zones for preparation, operations and measurement, transporting ions between them. Compare the cost of moving ions, selecting a mode and cooling motion with the exchanges a chip might need to route two states. A connection diagram alone misses much of the engineering trade.
? Why close the motional paths at the end of a gate? | To remove a record of the qubits | To copy the state | 0 | Residual state-dependent motion can distinguish the internal components and reduce their interference.

# 31 | Atoms in light | Optical tweezers and blockade
## Holding a neutral object
A neutral atom carries no net charge. A light field can still distort its electron cloud. In an appropriate laser field the atom experiences a force toward a region of high intensity. Focus a beam tightly enough and that region can serve as an optical tweezer. Arrays of tweezers let researchers arrange individual atoms into patterns, including lines and grids.

## Loading is a statistical problem
Imagine sixteen target sites, each filled independently with probability 0.9 on one loading attempt. The expected number filled is 14.4. The chance of a completely filled pattern is only 0.9 raised to the sixteenth power, about 18.5%. A high per-site probability and a high probability of a perfect array are different specifications. Try larger patterns on the display.

## Rearranging the array
A picture of the occupied sites tells the experimenter where atoms are missing. Additional traps can provide spare atoms. By moving occupied traps into vacant target positions one can improve the chance of assembling a complete array. This costs imaging, motion and time. The display is an illustration of the loading model before any rearrangement. Its dots are one sample, while the percentage describes all possible samples.

## Turning on an interaction
Two atoms sitting in stable internal levels can interact weakly. A laser can couple an atom to a highly excited Rydberg level with a very extended electron cloud. Two nearby atoms in such levels can interact strongly. That interaction shifts the energy of the doubly excited state. A laser tuned to excite one isolated atom may then be poorly tuned to excite the second.

## Blockade as a condition
Suppose the first atom has been excited. Its neighbor is now difficult to excite with the same pulse. If the first remained unexcited, the pulse can still act. This conditional response is called blockade. A controlled sequence of excitations and returns can give different logical inputs different phases. Carefully controlling those phases is part of turning blockade into a useful gate.

## Beyond a pair
On a grid each atom may have several nearby neighbors. Trying to perform many gates simultaneously can cause unintended interactions. Changing spacing, choosing a schedule or moving atoms can help. These choices link the logical question of which qubits should interact to optical hardware constraints. Counting how many atoms were loaded says little about how many simultaneous gates are accurate.

## Read a photograph carefully
A dark trap could mean that a particular state was selected by a readout procedure. It could also mean that an atom escaped. A careful protocol distinguishes these explanations or includes the ambiguity in its error budget. Ask when the image was taken, which attempts were retained and whether all sites were usable throughout the computation.
? Each of sixteen sites is independently filled 90% of the time. Roughly how often is the whole array filled? | 90% | 19% | 1 | All sixteen events must succeed together. Multiplying sixteen factors of 0.9 gives about 18.5%.

# 32 | Design a real test | A capstone experiment
## The claim
A lab hands you a device with a button labeled “prepare right”. It reports almost equal numbers of zeros and ones. The lab claims this proves it can prepare a coherent superposition. Your task is to design an experiment that could prove the claim wrong. Begin by writing down a rival explanation. A machine that selects up or down with equal probability would give the same vertical counts.

## Choose a discriminating measurement
Ask for two randomly interleaved kinds of trial. In one, prepare and read vertically. In the other, apply H before reading. A perfect right-pointing state predicts 50% zeros on the first kind and 100% on the second. A perfect central mixture predicts 50% on both. Write these predictions before collecting data. Interleaving reduces the risk that a slow drift affects only one measurement setting.

## Run the virtual device
Each choice on the display gives a new pair of batches from a simulated source. The labeled fraction controls how much of a perfect right-pointing preparation survives in a mixture with the central state. Both bars show observed zero fractions, first vertically and then after H. Select a partly coherent source. Repeat it. Record the spread before deciding how many shots you need.

## Turn a count into an estimate
Suppose the H batch contains 172 zeros out of 200. Estimate the horizontal component as twice the zero fraction minus one. That gives 0.72. Under independent sampling its estimated standard error is twice √(0.86 × 0.14 / 200), about 0.049. This is far from the zero predicted by a fair mixture. It is also below the one predicted by an ideal preparation.

## Challenge the apparatus
The analysis assumed the final H was correct. What if it systematically pushes outcomes toward zero? Test preparations whose expected X outcomes you know, including the opposite arrow. Calibrate readout on known vertical inputs. Repeat on different days. If state preparation and measurement are both untrusted, the data may not uniquely assign an error to one of them. State that limitation explicitly.

## Ask a harder question
An X coordinate of 0.72 could come from a short mixed arrow along X or from a longer arrow pointing partly along Y. Add a Y batch. If Y is appreciably nonzero, a coherent phase offset may explain some of the missing X contrast. Combine all three projections and their uncertainties. Compare the result with a physically allowed Bloch vector before labeling the fault.

## Write the result
A useful report names the preparation, the rival hypothesis, the operations, the number of fresh trials and the observed counts. Include uncertainty and the calibration assumptions. Say which interpretations the data disfavor and which remain possible. A claim about the prepared state is only as good as the measurements used to test it. This is the same standard to apply when reading a headline about a new processor.

## The return journey
Look back at the single arrow in the entrance hall. You can now interpret it as a set of experimental predictions, build three measurements to estimate its coordinates, explain how a gate turns phase into counts and design a control that can expose a false claim. To keep learning, change one assumption in the experiment. Predict the result before trying it. Then explain any discrepancy in terms of the state, the operation, the detector or the sample size.
? You observe 50% zeros vertically and 86% after H. What is the estimated X component? | 0.72 | 0.86 | 0 | The signed mean is the positive fraction minus the negative fraction. Subtract 0.14 from 0.86 to get 0.72.
`
