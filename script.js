let enterButton = document.getElementById('enter');
let againButton = document.getElementById('again');
let outputText = document.getElementById('output');

let randomNum = Math.ceil(Math.random() * 100);

const result = () => {
    let inputNum = document.getElementById('input').value;

    if (inputNum == randomNum) {
        outputText.innerHTML = "Correct! The Number is " + randomNum;
    } 
    else if (inputNum > randomNum && inputNum <= 100) {
        outputText.innerHTML = "Your Guess is High";
    } 
    else if (inputNum < randomNum && inputNum >= 1) {
        outputText.innerHTML = "Your Guess is Low";
    } 
    else if (inputNum < 1) {
        outputText.innerHTML = "Higher, It has to be between 1 and 100!";
    } 
    else if (isNaN(inputNum)) {
        outputText.innerHTML = "It is not a Number";
    } 
    else {
        outputText.innerHTML = "Lower, It has to be between 1 and 100!";
    }
}

enterButton.addEventListener('click', result);

againButton.addEventListener('click', function() {
    outputText.innerHTML = "The correct number was: " + randomNum;
    setTimeout(() => location.reload(), 2000);
});
