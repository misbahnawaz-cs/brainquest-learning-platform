```javascript
// BrainQuest JavaScript

function checkAnswer() {
    const answers = document.getElementsByName("answer");
    let selected = false;

    for (let answer of answers) {
        if (answer.checked) {
            selected = true;

            if (answer.parentElement.textContent.trim() === "HTML") {
                document.getElementById("feedback").textContent =
                    "Correct! Well done!";
            } else {
                document.getElementById("feedback").textContent =
                    "Incorrect. Try again!";
            }
        }
    }

    if (!selected) {
        document.getElementById("feedback").textContent =
            "Please select an answer.";
    }
}
```
