const textarea = document.querySelector("textarea");
const count = document.getElementById("count");
const button = document.querySelector("button");

textarea.addEventListener("input", () => {
    count.textContent = textarea.value.length;
});

button.addEventListener("click", () => {
    alert(textarea.value);
});
