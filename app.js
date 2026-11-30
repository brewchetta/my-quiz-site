// Quiz logic. Content comes from QUESTIONS (questions.js).

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score-text");
const progressFill = document.getElementById("progress-fill");
const stage = document.getElementById("stage");

let order = [];        // shuffled question list for this run
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(screen) {
  [startScreen, quizScreen, resultsScreen].forEach((s) => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function startQuiz() {
  slideOver(() => {
    order = shuffle(QUESTIONS);
    currentIndex = 0;
    score = 0;
    showScreen(quizScreen);
    renderQuestion();
  });
}

function renderQuestion() {
  const q = order[currentIndex];
  answered = false;

  progressEl.textContent = `Question ${currentIndex + 1} of ${order.length}`;
  questionEl.textContent = q.question;
  progressFill.style.width = `${(currentIndex / order.length) * 100}%`;
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  nextBtn.classList.add("hidden");
  nextBtn.textContent = currentIndex === order.length - 1 ? "See Results" : "Next";

  // Shuffle options, remembering which one is correct.
  const choices = shuffle(q.options.map((text, i) => ({ text, correct: i === q.answer })));

  optionsEl.innerHTML = "";
  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = choice.text;
    btn.dataset.correct = choice.correct;
    btn.addEventListener("click", () => handleAnswer(btn));
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(clickedBtn) {
  if (answered) return;
  answered = true;

  const isCorrect = clickedBtn.dataset.correct === "true";
  if (isCorrect) score++;

  optionsEl.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") btn.classList.add("correct");
  });
  if (!isCorrect) clickedBtn.classList.add("incorrect");

  feedbackEl.textContent = isCorrect ? "Correct!" : "Not quite.";
  feedbackEl.className = isCorrect ? "right" : "wrong";
  progressFill.style.width = `${((currentIndex + 1) / order.length) * 100}%`;
  nextBtn.classList.remove("hidden");
}

// Slide transition: the card currently on screen is cloned into a "ghost" that stays
// behind while the next card (question or results) slides up over it. The ghost is
// removed when the slide finishes.
const stageCards = [startScreen, quizScreen, resultsScreen];

function clearGhost() {
  stage.querySelectorAll(".ghost").forEach((g) => g.remove());
  stageCards.forEach((card) => card.classList.remove("enter"));
}

stageCards.forEach((card) => {
  card.addEventListener("animationend", (e) => {
    if (e.target === card) clearGhost();
  });
});

// `update` swaps in the next card's content/visibility; this wraps it in the animation.
function slideOver(update) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    update();
    return;
  }

  clearGhost();
  const current = stageCards.find((card) => !card.classList.contains("hidden"));
  const ghost = current.cloneNode(true); // snapshot of what the user just saw
  ghost.classList.add("ghost");
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  stage.appendChild(ghost);

  update();
  const entering = stageCards.find((card) => !card.classList.contains("hidden"));
  void entering.offsetWidth; // restart the CSS animation
  entering.classList.add("enter");
}

function nextQuestion() {
  currentIndex++;
  slideOver(() => {
    if (currentIndex >= order.length) {
      showResults();
    } else {
      renderQuestion();
    }
  });
}

function showResults() {
  progressFill.style.width = "100%";
  scoreEl.textContent = `You got ${score} out of ${order.length} correct.`;
  showScreen(resultsScreen);
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
document.getElementById("quiz-restart-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
