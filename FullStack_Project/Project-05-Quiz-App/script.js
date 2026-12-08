
const questions = [
    {
        question: "Which programming language is known as the language of the web?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Array", "Stack", "Linked List"],
        answer: "Stack"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which CSS property changes text color?",
        options: ["background", "font-style", "color", "text-align"],
        answer: "color"
    }
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("question-number");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;
let timeLeft = 20;
let timerInterval;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    quizCard.classList.remove("hidden");
    resultCard.classList.add("hidden");

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = 20;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    timerElement.textContent = `⏱ ${timeLeft}s`;
    feedback.textContent = "";
    feedback.style.color = "#cbd5e1";

    nextButton.disabled = true;

    optionsElement.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.classList.add("option");
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });

    startTimer();
}

function selectAnswer(selectedButton, selectedOption) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        feedback.textContent = "Correct Answer! 🎉";
        feedback.style.color = "#4ade80";
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent = `Wrong! Correct answer: ${correctAnswer}`;
        feedback.style.color = "#f87171";
    }

    nextButton.disabled = false;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `⏱ ${timeLeft}s`;

        if (timeLeft <= 5) {
            timerElement.style.color = "#f87171";
        } else {
            timerElement.style.color = "#38bdf8";
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function handleTimeUp() {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    feedback.textContent = `Time's up! Correct answer: ${correctAnswer}`;
    feedback.style.color = "#f87171";

    nextButton.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);

    quizCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    finalScore.textContent = `${score}/${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "Excellent! Perfect score! 🏆";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Great job! Keep learning! 👏";
    } else {
        resultMessage.textContent = "Keep practicing. You can do better! 💪";
    }

    progressBar.style.width = "100%";
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);

startQuiz();
