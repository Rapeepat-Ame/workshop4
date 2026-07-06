const btn = document.querySelector("button");
const count = document.getElementById("score");
const grade = document.getElementById("grade");

btn.addEventListener("click", () => {
    const score = Number(count.value);

    if (score >= 80) {
        grade.textContent = "Grade: A";
    } else if (score >= 75) {
        grade.textContent = "Grade: B+";
    } else if (score >= 70) {
        grade.textContent = "Grade: B";
    } else if (score >= 65) {
        grade.textContent = "Grade: C+";
    } else if (score >= 60) {
        grade.textContent = "Grade: C";
    } else if (score >= 65) {
        grade.textContent = "Grade: D+";
    } else if (score >= 60) {
        grade.textContent = "Grade: D";
    } else {
        grade.textContent = "Grade: E";
    }
});
