const questions = [
  {
    question: "Which ocean is largest in the world?",
    answers: [
      { text: "Atlantic", correct: false },
      { text: "Arctic", correct: false },
      { text: "Pacific", correct: true },
      { text: "Indian", correct: false }
    ]
  },
  {
    question: "Who was the first woman in space?",
    answers: [
      { text: "Mae Jemison", correct: false },
      { text: "Valentina Tereshkova", correct: true },
      { text: "Peggy Whitson", correct: false },
      { text: "Sally Ride", correct: false }
    ]
  },
  {
    question: "In which year did the Titanic sink?",
    answers: [
      { text: "1912", correct: true },
      { text: "1920", correct: false },
      { text: "1918", correct: false },
      { text: "1921", correct: false }
    ]
  },
  {
    question: "Which is the largest dam in the world?",
    answers: [
      { text: "Hoover Dam", correct: false },
      { text: "Tarbela Dam", correct: false },
      { text: "Three Gorges Dam", correct: true },
      { text: "Aswan High Dam", correct: false }
    ]
  },
  {
    question: "Which is the largest island in the world?",
    answers: [
      { text: "New Guinea", correct: false },
      { text: "Borneo", correct: false },
      { text: "Madagascar", correct: false },
      { text: "Greenland", correct: true }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  nextButton.style.display = "none";
  showQuestion();
}

// Show Question
function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.dataset.correct = answer.correct; // set for all buttons
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

// Reset State
function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

// Select Answer
function selectAnswer(e) {
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("incorrect");
  }

  // Show correct answers and disable all
  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

// Next Button
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

// Show Score
function showScore() {
  resetState();
  questionElement.innerText = `Your score is ${score} out of ${questions.length}`;
  nextButton.innerText = "Play Again";
  nextButton.style.display = "block";
  nextButton.onclick = startQuiz;
}

// Initialize
startQuiz();
