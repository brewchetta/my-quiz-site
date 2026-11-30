# CLAUDE.md

## Project
Single-page multiple-choice quiz site about **Chett Tiller** (the user). Vanilla HTML, CSS, and JS only — no frameworks, bundlers, or build steps.

## Run
Open `index.html` directly in a browser (works over `file://`). No server needed.
For local testing, `.claude/launch.json` defines a `quiz-site` config that runs `python serve.py 8080` → http://localhost:8080. The preview pane doesn't run scripts from `file://` URLs, so use it there. `serve.py` sends `Cache-Control: no-store`; plain `python -m http.server` doesn't, which makes browsers show stale CSS/JS after edits (user hit this) — don't switch back to it.

## File map
- `index.html` — page skeleton with three screens: `#start-screen`, `#quiz-screen`, `#results-screen`.
- `app.js` — all quiz logic (start, render question, lock/score answer, next, results, restart). Shuffles question order and option order each run.
- `questions.js` — the **only** place quiz content lives: `const QUESTIONS = [...]`.
- `styles.css` — currently just a `.hidden` utility.

## Question schema (`questions.js`)
```js
{ question: "…", options: ["a", "b", "c", "d"], answer: 0 }  // answer = index of correct option
```
Four options per question. Order in the file doesn't matter (app.js shuffles). Adding a question should never require editing `app.js`.

## Rules
- All questions are multiple choice and are about Chett Tiller.
- **The user supplies questions and the correct answers.** Never invent facts about Chett; ask him instead. Prompt him for new questions/answers when appropriate.
- **Claude writes the false answers** — make them plausible, similar in kind/length to the correct answer, and clearly wrong to someone who knows Chett.
- Do not use ES modules (`type="module"`, `import`/`export`) — they break on `file://`. Use plain `<script>` tags, loaded in order: `questions.js` then `app.js`.
- **Styling:** the user wants a BuzzFeed-quiz look — bold heavy headlines, red accent (`--red` in `styles.css`), big card-style answer buttons with green/red correct/incorrect states, progress bar, rounded pill buttons. Theme colors are CSS variables in `:root`. System font stack only (no external fonts/CDNs). Must stay mobile-friendly.
- Slide transition: `#stage` holds `#quiz-screen` and `#results-screen`. On Next (including the final jump to results), `slideOver()` in `app.js` clones the visible card into a `.ghost` and the incoming card slides up over it (`.enter` → `card-in` keyframes); the ghost is removed on `animationend`. `#stage` also holds `#start-screen`, so Start Quiz and Try Again slide too. Those two buttons also have an idle pulse (`btn-pulse`) and a hover pop. (A confetti burst on click was tried and removed at the user's request — don't re-add it.) Everything is skipped when `prefers-reduced-motion` is set. Note the ghost briefly duplicates element IDs — JS holds cached refs to the real nodes, so keep it that way (don't re-query by ID during the transition).
- `#quiz-restart-btn` is a small muted "Restart" link in the quiz card's header row (next to the "Question X of 8" label), so it never shifts when Next appears. It restarts immediately with no confirm prompt.
- JS toggles these classes for styling: `.hidden` (screens), `.correct` / `.incorrect` (answer buttons), `.right` / `.wrong` (`#feedback`).
- Keep it simple: no dependencies, no build tooling.

## Status
- Functionality skeleton built and tested.
- `questions.js` holds 8 real questions (birthplace state, favorite food, job, hobby, pets, favorite show, travel, surprising fact). More to come — ask the user for further batches.
