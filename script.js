let userScore = 0;
let compScore = 0;


const btn = document.querySelector("#reset");

btn.addEventListener("click", () => {
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
});

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice")
const options = ["rock", "paper", "scissors"];
const playGame = (userChoice) => {
    compChoice = options[Math.floor(Math.random() * 3)];
    if (userChoice === compChoice) {

    }
    else if (userChoice === "rock") {
        if (compChoice == "scissors") {
            userScore++;
            userScorePara.innerText = userScore;
        }
        else if (compChoice == "paper") {
            compScore++;
            compScorePara.innerText = compScore;
        }
    }

    else if (userChoice === "paper") {
        if (compChoice == "rock") {
            userScore++;
            userScorePara.innerText = userScore;
        }
        else if (compChoice == "scissors") {
            compScore++;
            compScorePara.innerText = compScore;
        }
    }
    else if (userChoice  === "scissors") {
        if(compChoice=="rock"){
            compScore++;
            compScorePara.innerText = compScore;
        }

        else if(compChoice == "paper"){
            userScore++;
            userScorePara.innerText = userScore;
        }
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log(userChoice);
        playGame(userChoice);
    });
});