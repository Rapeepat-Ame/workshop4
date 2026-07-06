const elementH1 = document.querySelector("h1");
const elementBtn = document.querySelector("button");

elementBtn.addEventListener("click", () => {
    if (elementH1.textContent === "มหาวิทยาลัยราชภัฏนครปฐม") {
        elementH1.textContent = "สาขาวิทยาการคอมพิวเตอร์ NPRU";
    } else {
        elementH1.textContent = "มหาวิทยาลัยราชภัฏนครปฐม";
    }
});