let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreup = document.querySelector("#user-score");
const compScoreup = document.querySelector("#comp-score");

const getcompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again";
    msg.style.backgroundColor = "black";
};

const showWinner = (userWin, userChoice, comchoice) => {
    if (userWin) {
        userScore++;
        userScoreup.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${comchoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScoreup.innerText = compScore;
        msg.innerText = `You Lose. ${userChoice} beats your ${comchoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    const comchoice = getcompchoice();
    if (userChoice === comchoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = comchoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = comchoice === "scissors" ? false : true;
        } else {
            userWin = comchoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, comchoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);

    });
});