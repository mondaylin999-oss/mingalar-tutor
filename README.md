# Mingalar Tutor

Burmese–English study tutor for Myanmar students who learn from English textbooks and think in Burmese.

A student pastes an English passage or chooses a Grade 12 topic. The app explains the idea in simple Burmese, shows an English key-term glossary, and runs a 5-question quiz with Burmese answer notes. Quiz history is saved locally, and weak topics are listed for review.

This prototype runs on a laptop with Node.js. It does not need a paid service. If no model key is set, it uses the built-in sample lesson bank and an offline fallback for unmatched passages.

## Kepler requirement (First Orbit)

First Orbit requires the project to be **built using Kepler**.

**This zip was not built with Kepler.** The Kepler requirement is only met if the project is built or run through Kepler with Monday's hackathon key. A finished app in a zip does not by itself satisfy that rule.

Kepler registration and the emailed key: https://kepler.aichargelabs.com/hackathon/

Suggested Kepler notes, to fill in only after a real Kepler run:

- Kepler version:
- Model / tool Kepler drove:
- Date of the Kepler run:
- What Kepler generated or changed:

Do not treat those blank lines as evidence that Kepler was used.

## Requirements

- Node.js 20 or newer
- npm

No database server, no account, and no API key are required.

## Run

```bash
cd mingalar-tutor
npm install
npm run build
npm start
```

Open http://127.0.0.1:3001

The first start copies `data/seed.json` to `data/store.json`. The seed already contains demo quiz history for student **Su Su**, including weak topics in acids and bases, and quadratic equations.

To restore that demo history later:

```bash
npm run seed
```

Development mode, with the Vite UI on port 5173 and the API on port 3001:

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5173

## Demo workflow

1. Open the app. The badge should say **Offline sample bank**.
2. Choose **Photosynthesis**, or paste the sample passage with **Try sample photosynthesis passage**.
3. Read the Burmese explanation and the English glossary.
4. Answer all 5 quiz questions and click **Score quiz**.
5. Open **Progress**. Weak topics and quiz history are stored in `data/store.json`.
6. Click **Review** on a weak topic to study it again.

Seeded weak topics: Acids, bases and pH; Quadratic equations.

## Optional live model

The offline bank is the default. A live model is used only when one of these environment variables is set before `npm start` or `npm run dev`:

```bash
export GROQ_API_KEY=your_key_here
# or
export GEMINI_API_KEY=your_key_here
```

If the live call fails, the app falls back to the offline bank. Do not put a real key in this repository or zip.

## What is included

- `src/` React + TypeScript UI
- `server/` Express API, sample lesson bank, optional Groq/Gemini proxy
- `data/seed.json` seeded demo progress
- `public/fonts/` Noto Sans Myanmar so Burmese text renders offline

## Limitations

- Offline explanations for unmatched pasted text are a study scaffold, not a full translation.
- The sample bank covers six Grade 12 topics: Newton's laws, Ohm's law, acids and bases, photosynthesis, cell structure, and quadratic equations.
- Progress is stored in a local JSON file on the machine that runs the app.

## GitHub Pages demo

The docs/ folder is a static copy of this app for GitHub Pages. It runs entirely in the browser. There is no Node or Python server on Pages.

Rebuild that static copy after UI changes with `npm run build:pages`. Keep `docs/.nojekyll` and the relative asset paths so the demo stays at `/mingalar-tutor`.

The original server behavior is included in docs/static-api.js, with the seeded demo data. Requests the app would send to /api are handled in the page. Changes that the original app saved on the server are stored in this browser's localStorage, so they stay after a reload on the same browser and are not shared with anyone else. Asset paths are relative, so the demo works from https://mondaylin999-oss.github.io/mingalar-tutor/.

To publish it, set GitHub Pages to deploy from the main branch and the /docs folder. To try it locally, serve this repository folder with any static file server and open /docs/. Opening docs/index.html directly from disk may not load the scripts.

The source app at the repository root still runs with its own local server, as described above. The GitHub Pages copy uses the same Learn, quiz, and Progress workflow.

The Kepler requirement is unchanged: it is only met if the project is built or run through Kepler with Monday's key. This repository was not built with Kepler.
