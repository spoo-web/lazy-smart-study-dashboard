let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const userScorePara = document.querySelector("#user-score");
const comScorePara = document.querySelector("#comp-score");

const gencompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
}

const drawGame = () => {
    msg.innerText = "Game was Draw. Play again"
    msg.style.backgroundColor = "#081b31"
};

const showWinner = (userWin, userChoise, comchoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! your ${userChoise} beats ${comchoice}`
        msg.style.backgroundColor = "Green"
    } else {
        comScore++;
        comScorePara.innerText = comScore;
        msg.innerText = `You Lose ${comchoice} beats your ${userChoise}`
        msg.style.backgroundColor = "red"
    }
}

const playGame = (userChoise) => {

    //generate computer choice
    const comchoice = gencompChoice();

    if (userChoise === comchoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoise === "rock") {
            //scissors , paper
            userWin = comchoice === "paper" ? false : true;
        } else if (userChoise === "paper") {
            //scissors , rock
            userWin = comchoice === "scissors" ? false : true;
        } else {
            //rock , paper
            userWin = comchoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoise, comchoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoise = choice.getAttribute("id");
        playGame(userChoise);
    })
})

