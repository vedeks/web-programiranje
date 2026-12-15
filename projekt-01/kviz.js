const correctAnswers = {
    q1: ["a"],
    q2: ["a", "b", "c"],
    q3: ["b"],
    q4: ["a", "b", "d"],
    q5: ["b"]
};

const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");
const quizForm = document.getElementById("quizForm");

checkBtn.addEventListener("click", () => {
    let score = 0;

    for (let question in correctAnswers) {

        const selected = Array.from(
            document.querySelectorAll(
                `input[name="${question}"]:checked`
            )
        ).map(input => input.value);

        const correct = correctAnswers[question];

        if (
            selected.length === correct.length &&
            correct.every(answer => selected.includes(answer))
        ) {
            score++;
        }
    }

    result.textContent = `Vaš rezultat: ${score}/5`;

    if (score === 5) {
        result.style.color = "green";
        result.textContent += " - Odlično!";
    } else if (score >= 3) {
        result.style.color = "#2457a7";
        result.textContent += " - Dobar rezultat!";
    } else {
        result.style.color = "red";
        result.textContent += " - Pokušajte ponovo!";
    }
});

quizForm.addEventListener("reset", () => {
    result.textContent = "";
});