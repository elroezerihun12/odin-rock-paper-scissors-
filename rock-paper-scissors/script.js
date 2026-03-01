// script.js
console.log("Hello World");
console.log("Rock Paper Scissors game is ready!");
// Step 2: Get computer choice
function getComputerChoice() {
    // Generate a random number between 0 and 1
    let randomNumber = Math.random();
    
    // Use the random number to choose rock, paper, or scissors
    if (randomNumber < 0.33) {
        return "rock";
    } else if (randomNumber < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Test the function (you can remove this later)
console.log("Computer chose:", getComputerChoice());
console.log("Computer chose:", getComputerChoice());
console.log("Computer chose:", getComputerChoice());
// Step 4: Declare score variables
let humanScore = 0;
let computerScore = 0;

// Test the scores
console.log("Initial scores - Human:", humanScore, "Computer:", computerScore);
