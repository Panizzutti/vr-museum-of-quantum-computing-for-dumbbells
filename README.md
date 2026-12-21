# VR Museum of Quantum Computing for Dumbbells

[**Try the live museum on GitHub Pages →**](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/) · [Shor’s algorithm, chapter 21](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#chapter-21) · [MIT license](LICENSE)

An interactive introduction to quantum computing in **32 chapters and 225 short sections**. Open the link on a phone, computer or WebXR headset. No installation, account or previous quantum mechanics required.

![The museum entrance with a sculpture of light above a circular platform](docs/entrance.jpg)

## Your first visit

Choose **Begin tour**. Start with a light switch and a single qubit. Follow the orange button, one step at a time. Try predicting what you’ll see before each measurement. **Back** restores the previous step, including your actual results.

In the first chapter you compare a sideways qubit with a random mixture of up and down. Both give roughly half zeros and half ones. You then apply the same gate to each preparation. One gives 100 zeros in a row. What did that gate reveal? The guide walks through the evidence before the first question.

Use **Review** to go back after a check. You can move on at any time. In the original eight exhibits, **Explore freely** opens extra controls and **Go deeper** explains the model. The other chapters put controls beside each step.

### Two ways to study the same chapter

**Step by step** gives you one explanation and experiment at a time. **Full chapter** puts the same steps on a single scrolling page, with numbered headings and references. Select **Open step** to return to a specific experiment. The model follows your place. Use **A−** or **A+** to adjust text size in either view.

![Full chapter view with numbered steps beside the interactive qubit](docs/reading.jpg)

### Replay your measurements

In chapter 1, step 7, select **Replay**. Each dot represents one trial. Pause after ten dots or drag the slider. How much does one more result change the percentage of ones? Try the same thing near the end. The dashed line marks 50%.

Replay uses your existing results. **Run another 100** collects a new batch.

![One hundred results and a running percentage with a replay slider](docs/experiment.jpg)

## Find your place

- **Resume** returns to the last chapter on this browser. Progress saves automatically, including your place in the text, lab settings and random samples. Clearing the site’s browser data removes those saves.
- **★** saves a section. Open **Contents** with the four-square icon to find bookmarks, search the text or look up a term in the **Glossary**.
- **Contents → Progress → Export progress** saves a small JSON file. On another device, select **Choose file**, check the summary and select **Use this progress**. This replaces progress in that browser. Chapter positions, bookmarks, passed checks and reading preferences transfer. Random samples and lab settings stay on the original device.

## What you’ll learn

| Part | Chapters | Try it |
| --- | --- | --- |
| [One qubit](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#chapter-1) | 01–08 | Estimate uncertainty from repeated shots, add complex amplitudes and reconstruct a state from three measurements. |
| [Quantum connections](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#chapter-9) | 09–16 | Build a two-qubit state, test a Bell correlation and follow the information in teleportation. |
| [Computing with circuits](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#chapter-17) | 17–24 | Trace reversible logic, simulate time evolution, visit the Shor exhibit and search for a low-energy state. |
| [From noise to hardware](https://panizzutti.github.io/vr-museum-of-quantum-computing-for-dumbbells/#chapter-25) | 25–32 | Diagnose faults, explore superconducting chips, ions and atoms, then design your own test of a hardware claim. |

## Move around

Tap the number beside the model to enter the gallery. Each exhibit carries its chapter number. The first gallery covers 1–8, the second 9–16, and so on. Select a number at the bottom to jump straight to that exhibit.

![Numbered qubit exhibit with the gallery navigation below](docs/gallery.jpg)

Drag or swipe the scene to look around a gallery. Face a display and watch its base light up. **Tap the display or its name** to approach it. On a keyboard, walk with **W A S D**. As you walk forward the prompt fills with light and the exhibit opens when you get close. Select the current display to return to its lesson.

Use the bottom arrows, keyboard arrows or **Contents** to jump between chapters across galleries. The **?** button opens controls and sources. To share a chapter, append its position to the live URL, for example `#chapter-14` for teleportation. The original eight links still work, including `#5` for Shor’s algorithm.

On a headset, open the live HTTPS link and choose **Enter VR**. Point a controller at a display or the lesson panel and pull the trigger. Use the chapter controls to travel between galleries. Choose **Exit VR** to return to the browser.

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

The shared lesson flow lives in `src/tour.js`. The four parts in `src/book/` and original exhibits in `src/lessons.js` are ordered by `src/course.js`. See `src/experiments.js` and `src/physics.js` for the simulations and `src/library.js` for reading mode and references. Three.js renders the hall and sculptures. The desktop and headset panels read the same lesson state.

## License

The original code, illustrations and lesson text are available under the [MIT license](LICENSE). You can use, modify, teach from and redistribute them with the copyright and license notice. The static build includes that notice in `assets/museum-license.txt`.

Three.js, Inter and JetBrains Mono retain their [third-party licenses](public/assets/licenses.txt). Linked books, research and other external material belong to their respective authors.
