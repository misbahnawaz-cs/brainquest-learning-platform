```javascript
// BrainQuest Quiz Function

function checkAnswer() {

    const answers = document.getElementsByName("answer");
    let selectedAnswer = "";

    for (let answer of answers) {
        if (answer.checked) {
            selectedAnswer = answer.value;
            break;
        }
    }

    const feedback = document.getElementById("feedback");

    if (selectedAnswer === "") {
        feedback.textContent = "Please select an answer!";
        feedback.style.color = "red";
    }

    else if (selectedAnswer === "HTML") {
        feedback.textContent = "Correct! Excellent work!";
        feedback.style.color = "green";
    }

    else {
        feedback.textContent = "Incorrect! Please try again.";
        feedback.style.color = "red";
    }
}
```
