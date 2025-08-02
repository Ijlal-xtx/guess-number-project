const button = document.querySelector(".btn");
const inputElement = document.querySelector(".input-box");
const remainingElement = document.querySelector(".remaining");
const previousGuessElement = document.querySelector(".Previous-Guesses");
let previousGuesses = [];
let remaining = 10;
randomNumber = Math.floor(Math.random() * 30) + 1;
button.addEventListener("click", () => {
  let userGuess = Number(inputElement.value.trim());

  if (inputElement.value.trim().length === 0) {
    return;
  }

  if (userGuess > 30 || userGuess <= 0 || isNaN(userGuess)) {
    alert("Enter any number between 1 and 30");
    inputElement.value = "";
    return;
  }
  if (userGuess > randomNumber){
    alert(`Guesss lower than  ${userGuess}`)
  }
  if(userGuess < randomNumber){
    alert(`Guesss higher than  ${userGuess}`)
  }

  if (remaining > 0) {
    if (userGuess === randomNumber) {
      alert(`You guessed it right! Random number was ${randomNumber}`);
      remaining = 10;
      previousGuesses = [];
      inputElement.value = "";
      randomNumber = Math.floor(Math.random() * 30) + 1;
    } else if (userGuess !== randomNumber) {
      inputElement.value = "";
      remaining -= 1;
      previousGuesses.push(userGuess);
    }
  }
  if (remaining === 0) {
    alert(`You lose! Random Number was: ${randomNumber} `);
    remaining = 10;
    previousGuesses = [];
    inputElement.value = "";
    randomNumber = Math.floor(Math.random() * 30) + 1;
  }
  
  previousGuessElement.textContent = `Previous Guesses: ${previousGuesses}`;
  remainingElement.textContent = `Guesses Remaining: ${remaining}`;
});
  previousGuessElement.textContent = `Previous Guesses: ${previousGuesses}`;
  remainingElement.textContent = `Guesses Remaining: ${remaining}`;
