
// Game Status Variables

let level, score, lives, maxNumber, secretNumber;
let highScore = localStorage.getItem("highScore") || 0;


// DOM Elements

const levelEl = document.getElementById("level");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const messageEl = document.getElementById("message");
const guessInput = document.getElementById("guessInput");
const highScoreEl = document.getElementById("highScore");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScoreEl = document.getElementById("finalScore");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");


// Adding Event Listeners

guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", restartGame);

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});


// Game Functions

function generateNumber() {
  return Math.floor(Math.random() * maxNumber) + 1;
}

function startGame() {
  level = 1;
  score = 0;
  lives = 5;
  maxNumber = 10;
  secretNumber = generateNumber();

  messageEl.textContent = "Guess a number!";
  gameOverScreen.classList.remove("active");
  highScoreEl.textContent = highScore;

  updateUI();
  guessInput.value = "";
  guessInput.focus();
}

function checkGuess() {
  const guess = Number(guessInput.value);
  if (!guess || lives <= 0) return;

  if (guess === secretNumber) {
    score += level * 10;
    messageEl.textContent = "🎉 Correct! Level up!";
    level++;
    lives = 5;
    maxNumber += 10;
    secretNumber = generateNumber();
  } else {
    lives--;
    messageEl.textContent =
      guess > secretNumber ? "⬇️ Lower!" : "⬆️ Higher!";
  }

  updateUI();
  guessInput.value = "";

  if (lives === 0) endGame();
}

function updateUI() {
  levelEl.textContent = level;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
}
function endGame() {
  finalScoreEl.textContent = score;
  gameOverScreen.classList.add("active");

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreEl.textContent = highScore;
  }
}

function restartGame() {
  startGame();
  gameOverScreen.classList.remove("active");
}



// Start Game Again

startGame();
