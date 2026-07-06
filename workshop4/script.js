const btns = document.querySelectorAll("buttom");
btns.forEach(btn =>{
    btn.addEventListener("click",()=>{
        document.body.style.backgroundColor = btn.textContent;
    });
});
const text = document.querySelector