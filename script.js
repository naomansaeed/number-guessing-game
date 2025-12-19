let secretnumber = Math.floor(Math.random() * 100) + 1;
document.getElementById("submit").addEventListener("click", guessNumber);
console.log(secretnumber)

function guessNumber() {
    let userGuess = document.getElementById("guess").value
    console.log(userGuess)
}