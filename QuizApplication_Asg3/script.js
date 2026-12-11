
// STEP 1: Create questions array

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used for styling web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: "CSS"
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "int",
            "string",
            "let",
            "define"
        ],
        answer: "let"
    },

    {
        question: "Which method prints output in the console?",
        options: [
            "console.print()",
            "console.log()",
            "print.console()",
            "log()"
        ],
        answer: "console.log()"
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "<!-- -->",
            "#",
            "//",
            "**"
        ],
        answer: "//"
    },

    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getClass()",
            "queryId()",
            "selectElement()"
        ],
        answer: "getElementById()"
    },

    {
        question: "Which event occurs when a button is clicked?",
        options: [
            "mouseover",
            "change",
            "click",
            "submit"
        ],
        answer: "click"
    },

    {
        question: "Which keyword is used to define a function?",
        options: [
            "function",
            "method",
            "define",
            "fun"
        ],
        answer: "function"
    }

];


// STEP 2: Declare variables

let currentQuestionIndex = 0;
let score = 0;


// STEP 3: Get HTML elements using DOM

const questionElement = document.getElementById("question");

const optionsElement = document.getElementById("options");

const feedbackElement = document.getElementById("feedback");

const nextButton = document.getElementById("next-btn");

const quizBox = document.getElementById("quiz-box");

const resultBox = document.getElementById("result-box");

const finalScoreElement = document.getElementById("final-score");

const restartButton = document.getElementById("restart-btn");


// STEP 4: Display question and options

function showQuestion() {

    // Get current question object

    let currentQuestion = questions[currentQuestionIndex];

    // Display question

    questionElement.textContent = currentQuestion.question;

    // Clear previous options

    optionsElement.innerHTML = "";

    feedbackElement.textContent = "";

    nextButton.disabled = true;


    // Create option buttons dynamically

    currentQuestion.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        // Add click event to each button

        button.addEventListener("click", function() {

            checkAnswer(button, option);

        });

        optionsElement.appendChild(button);

    });

}


// STEP 5: Check selected answer

function checkAnswer(selectedButton, selectedOption) {

    let currentQuestion = questions[currentQuestionIndex];

    let correctAnswer = currentQuestion.answer;

    let allButtons = document.querySelectorAll(".option-btn");


    // Disable all option buttons after selection

    allButtons.forEach(function(button) {

        button.disabled = true;

    });


    if (selectedOption === correctAnswer) {

        selectedButton.classList.add("correct");

        feedbackElement.textContent = "Correct Answer!";

        feedbackElement.style.color = "green";

        score++;

    }

    else {

        selectedButton.classList.add("wrong");

        feedbackElement.textContent =
            "Wrong Answer! Correct answer: " + correctAnswer;

        feedbackElement.style.color = "red";


        // Highlight correct answer in green

        allButtons.forEach(function(button) {

            if (button.textContent === correctAnswer) {

                button.classList.add("correct");

            }

        });

    }


    // Enable next button

    nextButton.disabled = false;

}


// STEP 6: Move to next question

nextButton.addEventListener("click", function() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    }

    else {

        showResult();

    }

});


// STEP 7: Display final score

function showResult() {

    quizBox.style.display = "none";

    resultBox.style.display = "block";


    let message = "";

    if (score >= 7) {

        message = "Excellent!";

    }

    else if (score >= 5) {

        message = "Good Job!";

    }

    else if (score >= 3) {

        message = "Keep Practicing!";

    }

    else {

        message = "Don't Give Up! Try Again.";

    }


    finalScoreElement.textContent =
        "You scored " + score + " out of 8 — " + message;

}


// STEP 8: Restart quiz

restartButton.addEventListener("click", function() {

    currentQuestionIndex = 0;

    score = 0;

    resultBox.style.display = "none";

    quizBox.style.display = "block";

    showQuestion();

});


// STEP 9: Start the quiz

showQuestion();
