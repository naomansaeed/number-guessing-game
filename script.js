// Generate a random number between 1-100
let secretNumber = Math.floor(Math.random() * 100) + 1;
//listen for the button click event
document.getElementById("submit").addEventListener("click", checkValidity);
//console.log(secretnumber)
let message = document.getElementById("message")

function checkValidity() {
    let userGuess = document.getElementById("guess").value
    if (isNaN(userGuess)) {
        message.textContent = "Please enter a valid number"
        return;
    }
    else userGuess = Number(userGuess)
         if (userGuess > 100 || userGuess < 1) {
              message.textContent = "Please only enter a number between 1-100."
              return;
          } else guessNumber(userGuess)
            
}

function guessNumber(userGuess) {
    
    //console.log(userGuess)

 
    if (userGuess > secretNumber) {
        message.textContent = "Your guess exceeds the secret."
    }
    else if (userGuess < secretNumber) {
        message.textContent = "Your guess is far smaller than the secret."
    }
    else {
        message.textContent = "Congratulations! You guessed correctly."
    } 
}