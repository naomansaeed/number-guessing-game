// Maximum number of attempts allowed
const maxAttempts = 7;
// Generate a random number between 1-100
let secretNumber = Math.floor(Math.random() * 100) + 1;
// Track the number of attempts
let attempts = 0;

// DOM elements
const guessInput = document.getElementById("guess");
const submitButton = document.getElementById("submit");
const resetButton = document.getElementById("reset");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");

// Initialize
updateAttemptsDisplay();

// Event listener for submit button
submitButton.addEventListener("click", checkValidity);
// Event listener for reset button
resetButton.addEventListener("click", resetGame);

function checkValidity() {
    let userGuess = guessInput.value;
    // Check for empty or non-numeric input
    if (userGuess === "" || isNaN(userGuess)) {
        messageEl.textContent = "Please enter a valid number.";
        return;
    }
    userGuess = Number(userGuess);

    // Check range
    if (userGuess < 1 || userGuess > 100) {
        messageEl.textContent = "Please only enter a number between 1–100.";
        return;
    }
    // Process the guess
    guessNumber(userGuess);
}

function guessNumber(userGuess) {
    attempts++;
    updateAttemptsDisplay();
    if (userGuess > secretNumber) {
        messageEl.textContent = "Your guess exceeds the secret.";
    }
    else if (userGuess < secretNumber) {
        messageEl.textContent = "Your guess is a bit smaller than the secret.";
    }
    else {
        messageEl.textContent = "Congratulations! You guessed correctly.";
        endGame(true);
        return;
    }

    if (attempts >= maxAttempts && userGuess !== secretNumber) {
        messageEl.textContent = `Game over! The secret number was ${secretNumber}.`;
        endGame(false);
    }
}

function updateAttemptsDisplay() {
    attemptsEl.textContent = `Attempts: ${attempts} / ${maxAttempts}`;
}

function endGame(isWin) {
    guessInput.disabled = true;
    submitButton.disabled = true;
    resetButton.style.display = "inline-block";
}

function resetGame() {
    // Reset game state 
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    // Reset UI elements
    guessInput.value = "";
    guessInput.disabled = false;
    submitButton.disabled = false;
    messageEl.textContent = "";
    resetButton.style.display = "none";

    // Update attempts display
    updateAttemptsDisplay();

    // Focus on input field
    guessInput.focus();
}

//listen for the button click event
//document.getElementById("submit").addEventListener("click", checkValidity);
//console.log(secretnumber)
//let message = document.getElementById("message")

//function checkValidity() {
//    let userGuess = document.getElementById("guess").value
//    if (isNaN(userGuess)) {
//        message.textContent = "Please enter a valid number"
//        return;
//    }
//    else userGuess = Number(userGuess)
//         if (userGuess > 100 || userGuess < 1) {
//              message.textContent = "Please only enter a number between 1-100."
//              return;
//          } else guessNumber(userGuess)
//      let rawValue = document.getElementById("guess").value;
//      let userGuess = Number(rawValue);

// Check for empty or non-numeric input
//      if (rawValue === "" || isNaN(userGuess)) {
//            message.textContent = "Please enter a valid number.";
//            return;
//        }

// Check range
//      if (userGuess > 100 || userGuess < 1) {
//            message.textContent = "Please only enter a number between 1–100.";
//            return;
//      }

// Now it's safe to proceed
//      guessNumber(userGuess);
//}

//function guessNumber(userGuess) {
//console.log(userGuess)
//    if (userGuess > secretNumber) {
//        message.textContent = "Your guess exceeds the secret."
//    }
//    else if (userGuess < secretNumber) {
//        message.textContent = "Your guess is far smaller than the secret."
//    }
//    else {
//        message.textContent = "Congratulations! You guessed correctly."
//    }
//}