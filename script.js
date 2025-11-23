//Creating Buttons
const rockBtn = document.createElement("button");
rockBtn.textContent = "Rock";

const paperBtn = document.createElement("button");
paperBtn.textContent = "Paper";

const scissorBtn = document.createElement("button");
scissorBtn.textContent = "Scissor";

//Adding Buttons to DOM
document.body.append(rockBtn, paperBtn, scissorBtn);

//div for results
const div = document.createElement("div");
div.style.marginTop = "20px";
document.body.append(div);

//scores
let humanScore = 0;
let computerScore = 0;

//computerChoice
function computerChoice(){    
    let random = Math.floor(Math.random()*3) +1
    if (random == 1) return "ROCK";
    if (random == 2) return "PAPER";
    return "SCISSOR";
}

function playRound(playerSelection){
    // Stop the game if either human or computer reach 5 scores.
    if (humanScore >=5 || computerScore >= 5) return;

    const computerSelection = computerChoice();

    let result = "";

    if (playerSelection === computerSelection){
        result = `Tie! You both chose ${playerSelection}`;
    }else if (
        (playerSelection === "ROCK" && computerSelection === "SCISSOR") ||
        (playerSelection === "PAPER" && computerSelection === "ROCK") ||
        (playerSelection === "SCISSOR" && computerSelection === "PAPER")
    ){
        result = `You Win! ${playerSelection} beats ${computerSelection}`;
        humanScore++;
    }else{
        result = `You Lose! ${computerSelection} beats ${playerSelection}`;
        computerScore++;
    }

    // Update DIV
    div.innerHTML = `
    <p> ${result} </p>
    <p> Score - Human: ${humanScore} | Computer: ${computerScore}</p>
    `;

    // Check the Winner

    if (humanScore === 5){
        div.innerHTML += `<h2> You win the Game!</h2>`;
    }else if (computerScore === 5){
        div.innerHTML += `<h2> You lose the Game!</h2>`;
    }
}
//Event Listeners
rockBtn.addEventListener("click", () => playRound("ROCK"));
paperBtn.addEventListener("click", () => playRound("PAPER"));
scissorBtn.addEventListener("click", () => playRound("SCISSOR"));
