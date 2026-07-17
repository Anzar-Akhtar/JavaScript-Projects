let dice = document.querySelector("#dice");
let rollBtn = document.querySelector("#rollBtn");
let result = document.querySelector("#result");

let diceEmoji = ["⚀","⚁","⚂","⚃","⚄","⚅"];

rollBtn.addEventListener("click", ()=>{
    let randomNumber = Math.floor(Math.random() * 6) + 1;
    dice.innerText = diceEmoji[randomNumber - 1];
    result.innerText = `You Rolled : ${randomNumber}`;
});