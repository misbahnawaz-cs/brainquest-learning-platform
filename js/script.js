```javascript
// BrainQuest Quiz System

const quizData = {
    web: {
        title: "Web Development",
        questions: [
            { q: "Which language creates webpage structure?", a: ["CSS", "HTML", "Python", "Java"], correct: 1 },
            { q: "Which language styles webpages?", a: ["HTML", "Java", "CSS", "C"], correct: 2 },
            { q: "Which language adds interactivity?", a: ["JavaScript", "HTML", "SQL", "CSS"], correct: 0 },
            { q: "What does CSS stand for?", a: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], correct: 1 },
            { q: "Which tag creates a hyperlink?", a: ["<p>", "<h1>", "<a>", "<img>"], correct: 2 }
        ]
    },

    programming: {
        title: "Programming",
        questions: [
            { q: "Which symbol ends a statement in C?", a: [";", ":", ".", ","], correct: 0 },
            { q: "Which is a loop in programming?", a: ["if", "for", "else", "switch"], correct: 1 },
            { q: "Which data type stores whole numbers in C?", a: ["float", "char", "int", "double"], correct: 2 },
            { q: "Which operator checks equality in C?", a: ["=", "==", "!=", "+"], correct: 1 },
            { q: "Which keyword returns a value from a function?", a: ["break", "continue", "return", "case"], correct: 2 }
        ]
    },

    ai: {
        title: "Artificial Intelligence",
        questions: [
            { q: "What does AI stand for?", a: ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Interface"], correct: 1 },
            { q: "Which is an AI application?", a: ["Calculator only", "Voice assistant", "Basic light switch", "Paper notebook"], correct: 1 },
            { q: "What is machine learning?", a: ["A type of hardware", "A programming language", "A way computers learn from data", "A web browser"], correct: 2 },
            { q: "Which is used in image recognition?", a: ["Deep learning", "Word processing", "File copying", "Printing"], correct: 0 },
            { q: "What is a dataset?", a: ["A collection of data", "A computer screen", "A keyboard", "A web address"], correct: 0 }
        ]
    },

    data: {
        title: "Data Science",
        questions: [
            { q: "What is data science mainly about?", a: ["Designing buildings", "Extracting insights from data", "Repairing computers", "Creating animations"], correct: 1 },
            { q: "Which tool is commonly used for data analysis?", a: ["Python", "Paint", "Notepad only", "Calculator only"], correct: 0 },
            { q: "What is a dataset?", a: ["A collection of data", "A computer cable", "A website theme", "An operating system"], correct: 0 },
            { q: "Which chart is useful for comparing categories?", a: ["Bar chart", "Audio file", "Text editor", "Folder"], correct: 0 },
            { q: "What does CSV stand for?", a: ["Computer Saved Values", "Comma-Separated Values", "Code System Version", "Central Storage Variable"], correct: 1 }
        ]
    }
};

let currentQuestion = 0;
let score = 0;
let selectedCourse = "web";

function startQuiz() {
    const params = new URLSearchParams(window.location.search);
    selectedCourse = params.get("subject") || "web";

    if (!quizData[selectedCourse]) {
        selectedCourse = "web";
    }

    currentQuestion = 0;
    score = 0;

    document.getElementById("quizTitle").textContent =
        quizData[selectedCourse].title + " Quiz";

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
    document.getElementById("nextButton").textContent =
        currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question";
}

function checkAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    const feedback = document.getElementById("feedback");

    if (!selected) {
        feedback.textContent = "Please select an answer!";
        feedback.style.color = "red";
        return;
    }

    const correct = quizData[selectedCourse].questions[currentQuestion].correct;

    if (Number(selected.value) === correct) {
        score++;
        feedback.textContent = "Correct! Well done!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Incorrect! The correct answer is: " +
            quizData[selectedCourse].questions[currentQuestion].a[correct];
        feedback.style.color = "red";
    }

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.disabled = true;
    });

    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        document.getElementById("feedback").textContent =
            "Please select an answer first!";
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
    const total = Number(localStorage.getItem("brainquestTotal") || 5);
    const subject = localStorage.getItem("brainquestSubject") || "Quiz";

    document.getElementById("subjectResult").textContent = subject;
    document.getElementById("score").textContent = score + " / " + total;
    document.getElementById("percentage").textContent =
        Math.round((score / total) * 100) + "%";

    document.getElementById("message").textContent =
        score === total ? "Perfect score! Excellent work!" :
        score >= 3 ? "Great job! Keep learning!" :
        "Keep practicing. You can do better!";
}
```
