# DiffEq Quest — McMaster MATH 2Z03

A browser based practice game for McMaster Engineering Mathematics III (MATH 2Z03), Fall 2026. It now uses Vite for local development and production builds. The game still has no account or cloud backend; progress stays in the current browser.

## Run the game

Install Node.js and npm. Node.js 20.19+ or 22.12+ is required by the current Vite version; Node.js 26 also worked during setup. On Windows, if PowerShell blocks `npm.ps1`, use `npm.cmd` instead.

Open PowerShell in this project folder (`C:\University_Prodigy\University_Prodigy`) and install the dependencies once:

```sh
npm.cmd install
```

To start the game in later sessions, run:

```sh
npm.cmd run dev
```

Open **http://localhost:5173/** in your browser. Keep the PowerShell window open while playing; press **Ctrl+C** in that window to stop the server. Explore the overworld with arrow keys, WASD, or the on-screen pad. Approach a character and press **E** to hear their story. Each dungeon has four rooms: defeat all enemies to earn a room key, recover its tool in room 2, then equip that tool to enter the boss room and the next overworld area. Defeat the boss and collect its keystone. Open Inventory to equip tools and review recovered keystones. Once all six keystones are collected, find the Null in the Stormglass Spire for a 10-question practice final covering the whole course. In battles, some questions are multiple choice and others expect a typed number or fraction.

If Vite says `"node" is not recognized` even though `node --version` works in PowerShell, add the Node installation folder to this terminal session's path and start Vite again:

```powershell
$nodeDir = Split-Path (Get-Command npm.cmd).Source
$env:Path = "$nodeDir;$env:Path"
npm.cmd run dev
```

This PATH fix lasts only for the current PowerShell window. Repeat the PATH commands above in every new PowerShell window before running Vite.

Use **Study mode topic** to select a topic and start a 10-question practice set. The map is the optional Quest mode; move with arrow keys, WASD, or the on-screen buttons and walk into a monster to start a battle. Use **Reset progress** to clear this browser's saved progress after confirming.

To create and preview a production build, run `npm.cmd run build` followed by `npm.cmd run preview`.

Progress is stored in that browser's local storage on that device. It does not sync between devices or browsers. If you use a private/incognito tab, browser data may be cleared when that session ends. An internet connection is only needed to install Vite dependencies and load the optional Google font.

## Project structure

```text
index.html
src/
  main.js
  style.css
  question-helpers.js
  questions/
    first-order.js
    models.js
    second-order.js
    advanced-ode.js
    laplace.js
    pdes.js
```

`main.js` runs the game, `style.css` contains the presentation, and each question module groups a course area. Shared randomization and notation helpers live in `question-helpers.js`. The story follows Nia, an apprentice cartographer restoring six keystones across the regions of Axiom Reach.

`diffeq-quest.html` is the pre-refactor standalone snapshot. Use `index.html` through Vite for the current version.

## Course alignment

The prototype's course label and content plan are based on the supplied tentative Fall 2026 course outline. Its listed progression includes first order ODEs and models, second order linear ODEs, Laplace transforms, and introductory PDEs. The current question bank samples classification, separable and first order linear equations, equilibria, cooling/population/tank models, characteristic roots, undetermined coefficients, oscillators/damping, Cauchy-Euler, basic boundary value problems, Laplace transform pairs/IVPs/partial fractions, and heat/wave/Laplace PDEs.

This is an early prototype, not a complete representation of the course. In particular, the outline also lists variation of parameters, Laplace translation and unit steps, additional Laplace properties including convolution, Dirac delta, and PDE boundary value methods. These need dedicated questions and review. Check the live course materials for changes to the tentative schedule.

## Adapting it to another course

The project can be extended to let a course administrator import an outline, review the extracted sections, and attach approved question sets to them. For accuracy, an uploaded syllabus should create a draft course structure that a person checks; it should not silently invent a complete course or mark generated questions as verified. The supplied MATH 2Z03 outline prohibits generative AI use, so any syllabus-reading or question-generation feature for this course must be designed to respect that course rule. A non-AI setup flow where an instructor enters topics and supplies reviewed questions is also possible.

## Academic use

The supplied outline says use of generative AI is prohibited in this course and cautions against unauthorized aids on tests and examinations. This game is intended for independent practice outside assessed work. Do not use it to complete or submit assignments, labs, tests, or exams, and follow the instructor's current rules for any assessed activity. The game is not an official McMaster product or endorsed course resource.

## Current prototype notes

- Study mode runs a 10 question set for one selected topic, gives immediate feedback, and tracks recent topic accuracy.
- Quest mode has a shared overworld, six themed dungeons with four rooms each, XP, levels, hints, and battles. Clear rooms for keys, recover and equip dungeon tools to access boss rooms and new areas, and collect keystones dropped by the bosses. All six keystones unlock a 10-question Null practice final sampled across the course.
- Progress is saved locally in the browser; use the reset button to start over.
- Question feedback currently uses each question's hint as a short worked check. It is not yet a full step-by-step solution, and generated questions/answers should be reviewed before relying on them for exam preparation.
- The course is currently fixed to MATH 2Z03. Course details and the question bank will need to become configurable when adding a course selector.
