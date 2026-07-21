let choices = document.querySelectorAll(".choice");
let userChoice = document.querySelector("#userChoice");
let compChoice = document.querySelector("#compChoice");
let result = document.querySelector("#result");
let userScore = document.querySelector("#userScore");
let compScore = document.querySelector("#compScore");

let computerChoices = ["rock", "paper", "scissor"];
let playerScore = 0;
let computerScore = 0;

choices.forEach((button) => {
    button.addEventListener("click", ()=>{
        let playerMove = button.id;
        let randomIndex = Math.floor(Math.random() * computerChoices.length);
        let compMove = computerChoices[randomIndex]
        
        userChoice.innerText = `You : - ${playerMove}`;
        compChoice.innerText = `Comp : - ${compMove}`;

        if(playerMove === compMove){
            result.innerText = "🤝 Draw!";
            result.style.color = "orange";
        }
        else if((playerMove === "rock" && compMove === "scissor") || (playerMove === "paper" && compMove === "rock") || (playerMove === "scissor" && compMove === "paper")){
            result.innerText = "🎉 You Win!";
            result.style.color = "green";
            playerScore++;
            userScore.innerText = `You : ${playerScore}`;
        }
        else {
            result.innerText = "😢 Computer Wins!";
            result.style.color = "red";
            computerScore++;
            compScore.innerText = `Comp : ${computerScore}`;
        }
    });
});