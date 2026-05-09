const colors = ["green", "red", "yellow", "blue"];

let gameSequence = [];
let userSequence = [];
let level = 0;
let started = false;

const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  if (!started) {
    started = true;
    level = 0;
    gameSequence = [];
    nextSequence();
  }
});

function nextSequence() {
  userSequence = [];
  level++;

  scoreDisplay.textContent = `Level: ${level}`;
  scoreDisplay.classList.remove("game-over");

  const randomColor = colors[Math.floor(Math.random() * 4)];
  gameSequence.push(randomColor);

  playSequence();
}

function playSequence() {
  let i = 0;

  const interval = setInterval(() => {
    flashButton(gameSequence[i]);
    playSound(gameSequence[i]);

    i++;

    if (i >= gameSequence.length) {
      clearInterval(interval);
    }
  }, 700);
}

function flashButton(color) {
  const button = document.getElementById(color);

  button.classList.add("flash");

  setTimeout(() => {
    button.classList.remove("flash");
  }, 300);
}

function playSound(color) {
  const audio = new Audio(
    `https://s3.amazonaws.com/freecodecamp/simonSound${
      colors.indexOf(color) + 1
    }.mp3`
  );

  audio.play();
}

document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    if (!started) return;

    const userColor = button.id;

    userSequence.push(userColor);

    flashButton(userColor);
    playSound(userColor);

    checkAnswer(userSequence.length - 1);
  });
});

function checkAnswer(currentIndex) {
  if (userSequence[currentIndex] === gameSequence[currentIndex]) {

    if (userSequence.length === gameSequence.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }

  } else {
    gameOver();
  }
}

function gameOver() {
  playWrongSound();

  scoreDisplay.textContent = `Game Over! Reached Level ${level}`;
  scoreDisplay.classList.add("game-over");

  started = false;
}

function playWrongSound() {
  const audio = new Audio(
    "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
  );

  audio.play();
}