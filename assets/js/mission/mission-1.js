const quizData = [
  {
    question: "Which one of these is “buffalo”?",
    answers: ["cow.jpeg", "buffalo.jpeg", "bison.jpeg"],
    correct: 1,
  },
  {
    question: "Which one of these is “apple”?",
    answers: ["buffalo.jpeg", "buffalo.jpeg", "buffalo.jpeg"],
    correct: 2,
  },
  {
    question: "Which one of these is “car”?",
    answers: ["buffalo.jpeg", "buffalo.jpeg", "buffalo.jpeg"],
    correct: 1,
  },
  {
    question: "Which one of these is “book”?",
    answers: ["buffalo.jpeg", "buffalo.jpeg", "buffalo.jpeg"],
    correct: 0,
  },
  {
    question: "Which one of these is “pizza”?",
    answers: ["buffalo.jpeg", "buffalo.jpeg", "buffalo.jpeg"],
    correct: 1,
  },
];
let done = false;
let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progress = document.getElementById("progress");
const resultBar = document.getElementById("result");
const resultText = document.getElementById("resultText");
const finalScreen = document.getElementById("final-screen");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restart");
const correctAnswer = document.getElementById("correctAnswer");
const wrongAnswer = document.getElementById("wrongAnswer");

function loadQuestion() {
  const q = quizData[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.answers.forEach((ans, idx) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerHTML = `<img
            src="../../assets/img/${ans}"
              style="border-radius: 10px"
              width="100%"
              height="100%"
            />`;
    div.addEventListener("click", () => checkAnswer(idx, div));
    optionsEl.appendChild(div);
  });

  updateProgress();
}
function checkAnswer(selected, div) {
  if (done) return;
  done = true;
  div.classList.add("active");
  const correct = quizData[current].correct === selected;
  resultText.textContent = correct ? "Excellent!" : "Wrong:(";
  if (correct) {
    correctAnswer.style.display = "flex";
    wrongAnswer.style.display = "none";
    resultBar.style.background = "#e9e8fb";
  } else {
    correctAnswer.style.display = "none";
    wrongAnswer.style.display = "flex";
    resultBar.style.background = "#ffc9c9";
  }
  resultBar.style.display = "flex";

  if (correct) {
    score++;
  }
  setTimeout(() => {
    resultBar.style.display = "none";
    current++;
    if (current < quizData.length) {
      loadQuestion();
    } else {
      showResults();
    }
    done = false;
  }, 1000);
}

function updateProgress() {
  const percent = (current / quizData.length) * 100;
  progress.style.width = percent + "%";
}

function showResults() {
  document.getElementById("quiz-section").style.display = "none";
  finalScreen.style.display = "block";
  progress.style.width = "100%";
  scoreText.textContent = `You got ${score} out of ${quizData.length} correct! 🎉`;
}

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  finalScreen.style.display = "none";
  document.getElementById("quiz-section").style.display = "block";
  resultBar.style.display = "none";
  loadQuestion();
});

loadQuestion();
