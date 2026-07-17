let body = document.body;
let colorCode = document.querySelector("#colorCode");
let generateBtn = document.querySelector("#generateBtn");
let hex = "0123456789ABCDEF";

generateBtn.addEventListener("click", ()=>{
    let color = "#";

    for(let i = 0; i < 6; i++){
        let randomIndex = Math.floor(Math.random() * hex.length);

        let randomColor = hex[randomIndex];
        color += randomColor;

    }

    body.style.backgroundColor = color;
    colorCode.innerText = color;
});