# VR Museum of Quantum Computing for Dumbbells

[**Enter the live museum**](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/) · [Jump to the Shor exhibit](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#5)

Open the museum in a browser and select **Begin tour**. No installation or sign-in required. On a WebXR headset, open the same link and select **Enter VR**.

**Can you tell a qubit from a coin?** Prepare a qubit pointing sideways. Measure it 100 times, starting fresh each time. You’ll get about as many zeros as ones. A coin can do that too.

Now give both preparations the same quantum operation. One keeps producing a random mix. The other gives you **100 zeros**. The first room lets you run that experiment, rewind it, and figure out where the difference came from.

![The museum entrance, with a knot of blue and orange light suspended above a circular platform](docs/entrance.jpg)

Eight self-paced exhibits run in a browser on desktop, phone, or a WebXR headset. No quantum hardware, account, or previous coursework required.

## Run locally

Install [Node.js](https://nodejs.org/) 22.12 or newer and Git, then run

```sh
git clone https://github.com/Panizzutti/vr-museum-of-quantum-computing-for-dumbbells.git
cd vr-museum-of-quantum-computing-for-dumbbells
npm ci
npm run dev
```

Open the local address printed in the terminal, usually [localhost:5173](http://127.0.0.1:5173/). Keep the terminal open while you visit. Press **Ctrl+C** to stop.

**On macOS**, you can also double-click `Launch.command` in the project folder after installing Node.js. The first launch installs dependencies and builds the site. Subsequent launches reuse the build until the source changes. The launcher opens the museum in your default browser.

## Take the tour

Choose **Begin tour** and follow the orange button. It advances one step. Watch the sculpture change before moving on. **Back** restores your previous results, including the actual random samples. The arrows at the bottom of the screen jump between whole rooms.

At the end of each guide, **Try a question** checks what you just observed. If you get stuck, use **Review**. **Explore freely** opens the experiment controls. From there you can select **Go deeper** for more math or **Back to guide** to pick up where you left off.

| Room | Try this |
| --- | --- |
| 01 · A single qubit | Compare a sideways qubit with a random mix of up and down. Apply H to both. |
| 02 · Interference | Leave both paths open and make one detector go completely dark. |
| 03 · Entanglement | Measure two qubits sideways to distinguish a Bell pair from a shared coin toss. |
| 04 · Losing coherence | Let a nearby particle record the path. Watch the interference pattern fade. |
| 05 · Shor’s algorithm | Rotate a sculpture and compare how long the petals and a single marker take to return. |
| 06 · Catching errors | Find two different mistakes that trigger exactly the same warnings. |
| 07 · Inside the fridge | Trace a signal from a warm cable down to a superconducting chip and back. |
| 08 · The state of the art | Compare three hardware experiments and test how errors accumulate in a toy model. |

![A qubit experiment comparing the results of applying the same gate to two different preparations](docs/experiment.jpg)

### Move around

| Action | Desktop | Phone | VR controller |
| --- | --- | --- | --- |
| Look around | Drag the scene | Swipe the scene | Turn your head |
| Use an exhibit | Click its buttons | Tap its buttons | Aim at the panel and pull the trigger |
| Change rooms | Arrow keys or exhibit map | Bottom arrows or exhibit map | Room arrows or grip to advance |
| Return to the guide view | R or Escape | Recenter view | Face the original direction |

On desktop, **W A S D** lets you walk around the hall. Press **E** near another exhibit to open it. The **?** button opens the visitor guide and source links. Share a particular room by adding its number to the address, for example `#3` for entanglement.

## Host your own copy

Build the static site from the project directory after installing dependencies.

```sh
npm run build
npm run preview
```

1. Check the preview URL in your browser. The preview server is local to your computer.
2. Upload the **contents of `dist/`** to an HTTPS static host. Keep `index.html` beside the `assets/` directory. For a host that builds from Git, use `npm ci && npm run build` and set the publish directory to `dist`. Relative asset paths support hosting under a subdirectory.
3. Open the hosted HTTPS address directly in the headset browser. Connect the controllers and choose **Enter VR**. Look slightly left for the lesson panel.
4. Use the trigger to select a button. Choose **Exit VR** to return to the flat view.

This repository publishes the built site from the root of the `gh-pages` branch. The source lives on `main`. To update a branch-based deployment, build again and publish the new contents of `dist/` alongside an empty `.nojekyll` file on the publishing branch.

### If something looks wrong

- **Blank scene** — use a browser with WebGL 2 and hardware acceleration enabled. Open a server URL instead of double-clicking `index.html`.
- **The headset cannot reach localhost** — localhost points to the device you’re holding. Use the hosted HTTPS address.
- **Enter VR opens setup instructions** — immersive mode requires a WebXR browser, local-floor tracking, and tracked controllers. The desktop and mobile tour still works without a headset.
- **An old version appears** — rebuild, publish the complete updated `dist/` folder, and reload the page.

## How to read the models

The experiments simulate idealized quantum systems in JavaScript. Finite samples fluctuate. The sphere represents the prepared state, and the colored waves represent probability amplitudes. The Shor exhibit uses rotational symmetry to illustrate periodicity and explains the historical result. It does not execute a factoring algorithm.

The three-switch model illustrates a limited kind of error correction. The hardware gallery is a **December 2026** snapshot. Its hypothetical reliability calculator assumes independent faults and reports the probability of zero faults during a run. That differs from the probability of a correct answer.

The visitor guide links to [IBM’s quantum information course](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information), [NIST’s introduction](https://www.nist.gov/quantum-information-science/quantum-computing-explained), and the hardware teams’ reports on [Willow](https://research.google/blog/making-quantum-error-correction-work/), [Nighthawk r2](https://www.ibm.com/quantum/blog/nighthawk-r2), and [Helios](https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic).

## Development and testing

- `npm test` checks the simulation, lesson order, quiz feedback, and restored samples.
- `node shot.mjs` walks through the production site in Chrome at desktop and mobile sizes. Start `npm run preview` first. Set `MUSEUM_URL` to override the default address on port 4173.
- `node xr-test.mjs` checks the headset panel and simulated controller selection. Start `npm run dev` on port 5173 first. Both browser tests use locally installed Google Chrome and save screenshots in `.qa/`. Simulated input cannot verify comfort or tracking on physical headsets.

The shared lesson flow lives in `src/tour.js`. The experiments, questions, and sources are in `src/lessons.js` and `src/physics.js`. Three.js renders the hall and sculptures. The desktop and headset panels read the same lesson state.

The app bundles its own assets. Third-party notices for Three.js and the two font families are in [licenses.txt](public/assets/licenses.txt).
