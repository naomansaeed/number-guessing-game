// Generate a random number between 1-100
let secretNumber = Math.floor(Math.random() * 100) + 1;
//listen for the button click event
document.getElementById("submit").addEventListener("click", guessNumber);
//console.log(secretnumber)
let message = document.getElementById("message")

function guessNumber() {
    let userGuess = document.getElementById("guess").value
    //console.log(userGuess)
    if (userGuess > 100 || userGuess < 1) {
        message.textContent = "Please only enter a number between 1-100."
    } 
    else if (userGuess > secretNumber) {
        message.textContent = "Your guess eexceeds the secret."
    }
    else if (userGuess < secretNumber) {
        message.textContent = "Your guess is far smaller than the secret."
    }
    else {
        message.textContent = "Congratulation! You guessed correctly."
    } 
}