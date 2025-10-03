const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");
const progressBar = document.getElementById("progress-bar");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let shuffledQuestions = [];

// Quiz Questions
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyperlinks and Text Markup Language", correct: false },
            { text: "Highlevel Text Making Language", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JQuery", correct: false },
            { text: "CSS", correct: true },
            { text: "XML", correct: false }
        ]
    },
    {
        question: "Which is not a JavaScript framework?",
        answers: [
            { text: "React", correct: false },
            { text: "Angular", correct: false },
            { text: "Vue", correct: false },
            { text: "Django", correct: true }
        ]
    },
    {
        question: "Which tag is used for JavaScript?",
        answers: [
            { text: "<script>", correct: true },
            { text: "<javascript>", correct: false },
            { text: "<js>", correct: false },
            { text: "<code>", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            { text: "//", correct: true },
            { text: "/* */", correct: false },
            { text: "#", correct: false },
            { text: "<!-- -->", correct: false }
        ]
    }
];

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        setNextQuestion();
    } else {
        showResult();
    }
});
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5); // shuffle
    currentQuestionIndex = 0;
    score = 0;
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
    startTimer();
    updateProgressBar();
}

function showQuestion(question) {
    questionElement.textContent = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");
        if (answer.correct) button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timerElement.textContent = `${timeLeft}s`;
    nextBtn.classList.add("hidden");
    answerButtons.innerHTML = "";
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";
    if (correct) score++;
    Array.from(answerButtons.children).forEach(button => {
        button.style.background = button.dataset.correct === "true" ? "green" : "red";
        button.disabled = true;
    });
    clearInterval(timer);
    nextBtn.classList.remove("hidden");
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextBtn.classList.remove("hidden");
            Array.from(answerButtons.children).forEach(btn => btn.disabled = true);
        }
    }, 1000);
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    progressBar.style.width = progress + "%";
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreElement.textContent = `${score} / ${shuffledQuestions.length}`;

    // High Score save
    let highScore = localStorage.getItem("highScore") || 0;
    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }
    highScoreElement.textContent = highScore;
}


function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreElement.textContent = `${score} / ${shuffledQuestions.length}`;

    // High Score save
    let highScore = localStorage.getItem("highScore") || 0;
    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }
    highScoreElement.textContent = highScore;

    // 🎉 Appreciation for Full Score
    const appreciation = document.getElementById("appreciation");
    if (score === shuffledQuestions.length) {
        appreciation.textContent = "🎉 Congratulations! Perfect Score! 🎉";
        appreciation.classList.remove("hidden");
        launchConfetti();
    } else {
        appreciation.classList.add("hidden");
    }
}

// 🎊 Confetti Generator
function launchConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.backgroundColor = getRandomColor();
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

function getRandomColor() {
    const colors = ["#ff0", "#0f0", "#f0f", "#0ff", "#ff5733", "#3498db"];
    return colors[Math.floor(Math.random() * colors.length)];
}
