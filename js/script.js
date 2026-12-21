
// BrainQuest Quiz System

const quizData = {
    web: {
        title: "Web Development",
        questions: [
            { q: "Which language creates webpage structure?", a: ["CSS", "HTML", "Python", "Java"], correct: 1 },
            { q: "Which language styles webpages?", a: ["HTML", "Java", "CSS", "C"], correct: 2 },
            { q: "Which language adds interactivity?", a: ["JavaScript", "HTML", "SQL", "CSS"], correct: 0 },
            { q: "What does CSS stand for?", a: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], correct: 1 },
            { q: "Which tag creates a hyperlink?", a: ["p", "h1", "a", "img"], correct: 2 },
            { q: "Which tag displays an image?", a: ["image", "img", "picture", "src"], correct: 1 },
            { q: "Which property changes text color?", a: ["font", "background", "color", "style"], correct: 2 },
            { q: "Which symbol selects an ID in CSS?", a: [".", "#", "*", "@"], correct: 1 },
            { q: "What does DOM stand for?", a: ["Document Object Model", "Data Object Method", "Digital Order Model", "Document Oriented Method"], correct: 0 },
            { q: "Which HTML tag creates a table?", a: ["table", "tr", "td", "tab"], correct: 0 }
        ]
    },

    programming: {
        title: "Programming",
        questions: [
            { q: "Which symbol ends a statement in C?", a: [";", ":", ".", ","], correct: 0 },
            { q: "Which is a loop in programming?", a: ["if", "for", "else", "switch"], correct: 1 },
            { q: "Which data type stores whole numbers in C?", a: ["float", "char", "int", "double"], correct: 2 },
            { q: "Which operator checks equality in C?", a: ["=", "==", "!=", "+"], correct: 1 },
            { q: "Which keyword returns a value from a function?", a: ["break", "continue", "return", "case"], correct: 2 },
            { q: "Which language is commonly used for Android development?", a: ["Kotlin", "HTML", "CSS", "SQL"], correct: 0 },
            { q: "What is a variable?", a: ["A storage location", "A loop", "An error", "A function"], correct: 0 },
            { q: "Which data type stores true or false?", a: ["int", "boolean", "float", "string"], correct: 1 },
            { q: "Which statement is used for decision-making?", a: ["for", "while", "if", "print"], correct: 2 },
            { q: "What is an array?", a: ["A collection of elements", "A single operator", "A loop", "A compiler"], correct: 0 }
        ]
    },

    ai: {
        title: "Artificial Intelligence",
        questions: [
            { q: "What does AI stand for?", a: ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Interface"], correct: 1 },
            { q: "Which is an AI application?", a: ["Calculator only", "Voice assistant", "Basic light switch", "Paper notebook"], correct: 1 },
            { q: "What is machine learning?", a: ["A type of hardware", "A programming language", "A way computers learn from data", "A web browser"], correct: 2 },
            { q: "Which is used in image recognition?", a: ["Deep learning", "Word processing", "File copying", "Printing"], correct: 0 },
            { q: "What is a dataset?", a: ["A collection of data", "A computer screen", "A keyboard", "A web address"], correct: 0 },
            { q: "What is a chatbot?", a: ["A conversational computer program", "A computer virus", "A database", "A printer"], correct: 0 },
            { q: "What does NLP stand for?", a: ["Natural Language Processing", "Network Learning Program", "New Logic Process", "Natural Link Program"], correct: 0 },
            { q: "Which is a machine learning task?", a: ["Classification", "Typing", "Printing", "Formatting"], correct: 0 },
            { q: "What is deep learning based on?", a: ["Neural networks", "Spreadsheets", "Web pages", "File systems"], correct: 0 },
            { q: "Which device can use AI?", a: ["Smartphone", "Paper", "Notebook", "Pencil"], correct: 0 }
        ]
    },

    data: {
        title: "Data Science",
        questions: [
            { q: "What is data science mainly about?", a: ["Designing buildings", "Extracting insights from data", "Repairing computers", "Creating animations"], correct: 1 },
            { q: "Which tool is commonly used for data analysis?", a: ["Python", "Paint", "Notepad only", "Calculator only"], correct: 0 },
            { q: "What is a dataset?", a: ["A collection of data", "A computer cable", "A website theme", "An operating system"], correct: 0 },
            { q: "Which chart compares categories?", a: ["Bar chart", "Audio file", "Text editor", "Folder"], correct: 0 },
            { q: "What does CSV stand for?", a: ["Computer Saved Values", "Comma-Separated Values", "Code System Version", "Central Storage Variable"], correct: 1 },
            { q: "What is data cleaning?", a: ["Removing errors from data", "Deleting all files", "Designing websites", "Writing code only"], correct: 0 },
            { q: "Which language is popular in data science?", a: ["Python", "HTML", "CSS", "XML"], correct: 0 },
            { q: "What is a database?", a: ["Organized collection of data", "A programming loop", "A web browser", "An image editor"], correct: 0 },
            { q: "Which chart shows proportions?", a: ["Pie chart", "Line of code", "Text document", "Audio chart"], correct: 0 },
            { q: "What does AI stand for?", a: ["Artificial Intelligence", "Automatic Input", "Advanced Internet", "Applied Information"], correct: 0 }
        ]
    }
};

let currentQuestion = 0;
let score = 0;
let selectedCourse = "web";
let answered = false;

function startQuiz() {
    const params = new URLSearchParams(window.location.search);
    selectedCourse = params.get("subject") || "web";

    if (!quizData[selectedCourse]) selectedCourse = "web";

    currentQuestion = 0;
    score = 0;
    answered = false;

    const title = document.getElementById("quizTitle");
    if (title) title.textContent = quizData[selectedCourse].title + " Quiz";

    const next = document.getElementById("nextButton");
    if (next) {
        next.textContent = "Next Question";
        next.disabled = true;
        next.onclick = nextQuestion;
    }

    // Create Submit button if it does not already exist.
    let submit = document.getElementById("submitButton");

    if (!submit && next) {
        submit = document.createElement("button");
        submit.id = "submitButton";
        submit.textContent = "Submit Answer";
        submit.type = "button";
        next.parentNode.insertBefore(submit, next);
    }

    if (submit) {
        submit.textContent = "Submit Answer";
        submit.disabled = false;
        submit.onclick = checkAnswer;
    }

    showQuestion();
}

function showQuestion() {
    const questions = quizData[selectedCourse].questions;
    const item = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("question").textContent = item.q;

    const options = document.getElementById("options");
    options.innerHTML = "";

    item.a.forEach((answer, index) => {
        const label = document.createElement("label");
        label.className = "answer-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + answer));
        options.appendChild(label);
    });

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextButton").disabled = true;
    document.getElementById("submitButton").disabled = false;
    document.getElementById("submitButton").textContent = "Submit Answer";
    document.getElementById("nextButton").textContent =
        currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question";

    answered = false;
}

function checkAnswer() {
    if (answered) return;

    const selected = document.querySelector('input[name="answer"]:checked');
    const feedback = document.getElementById("feedback");

    if (!selected) {
        feedback.textContent = "Please select an answer first!";
        feedback.style.color = "red";
        return;
    }

    const item = quizData[selectedCourse].questions[currentQuestion];

    if (Number(selected.value) === item.correct) {
        score++;
        feedback.textContent = "Correct! Well done!";
        feedback.style.color = "green";
    } else {
        feedback.textContent =
            "Incorrect! Correct answer: " + item.a[item.correct];
        feedback.style.color = "red";
    }

    answered = true;

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.disabled = true;
    });

    document.getElementById("submitButton").disabled = true;
    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {
    if (!answered) {
        document.getElementById("feedback").textContent =
            "Please submit your answer first!";
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizData[selectedCourse].questions.length) {
        showQuestion();
    } else {
        localStorage.setItem("brainquestScore", score);
        localStorage.setItem(
            "brainquestTotal",
            quizData[selectedCourse].questions.length
        );
        localStorage.setItem("brainquestSubject", quizData[selectedCourse].title);

        window.location.href = "result.html";
    }
}

function showResult() {
    const score = Number(localStorage.getItem("brainquestScore") || 0);
    const total = Number(localStorage.getItem("brainquestTotal") || 10);
    const subject = localStorage.getItem("brainquestSubject") || "Quiz";

    const subjectElement = document.getElementById("subjectResult");
    const scoreElement = document.getElementById("score");
    const percentageElement = document.getElementById("percentage");
    const messageElement = document.getElementById("message");

    if (subjectElement) subjectElement.textContent = subject;
    if (scoreElement) scoreElement.textContent = score + " / " + total;

    if (percentageElement) {
        percentageElement.textContent =
            Math.round((score / total) * 100) + "%";
    }

    if (messageElement) {
        messageElement.textContent =
            score === total ? "Perfect score! Excellent work!" :
            score >= total * 0.6 ? "Great job! Keep learning!" :
            "Keep practicing. You can do better!";
    }
}

// Automatically initialize the correct page.
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("quizTitle")) {
        startQuiz();
    }

    if (document.getElementById("subjectResult")) {
        showResult();
    }
});
