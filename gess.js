let gameName = "Gess the letter";
document.title = gameName;
document.querySelector("h1").textContent = gameName;
document.querySelector("footer").textContent = `${gameName} Game made by 0xbt`;

// Generate inputs
let numberOfTries = 6;
let numberOfletters = 6;
let currentTry = 1;
let numberOfHints = 4;

// gess wordes
let wordToGess = ""
let Words = ["Tomato", "Banana", "pepper", "Onions", "Rabbit", "Donkey"];
wordToGess = Words[Math.floor(Math.random() * Words.length)].toUpperCase();
let messagearea = document.querySelector(".message");
// Hint letters
document.querySelector(".hint span").innerHTML = numberOfHints;
const hintButton = document.querySelector(".hint");
hintButton.addEventListener("click", getHint)

function generateInputs() {
    const inputsContainer = document.querySelector(".inputs");
    for (let i = 1; i <= numberOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;

        if (i !== 1) tryDiv.classList.add("disabled");

        for (let j = 1; j <= numberOfletters; j++) {
            const letterInput = document.createElement("input");
            letterInput.type = "text";
            letterInput.id = `gess-${i}-letter-${j}`;
            letterInput.maxLength = 1;
            tryDiv.appendChild(letterInput);
        }

        inputsContainer.appendChild(tryDiv);
    }

    // Add the first input to the focus
    inputsContainer.children[0].children[1].focus();

    // Disable all inputs except the first try
    const disabledInputs = document.querySelectorAll(".disabled input");
    disabledInputs.forEach(input => (input.disabled = true));

    const inputs = document.querySelectorAll(".inputs input");
    inputs.forEach((input, index) => {
        input.addEventListener("input", function () {

            this.value = this.value.replace(/[^A-Za-z]/g, '').toUpperCase();

            const nextInput = inputs[index + 1];
            if (
                this.value.length === 1 &&
                nextInput &&
                !nextInput.disabled
            ) {
                nextInput.focus();
            }
        });

        input.addEventListener("keydown", function (event) {
            if (event.key === "Backspace" && this.value === "") {

                const previousInput = inputs[index - 1];
                if (previousInput && !previousInput.disabled) {
                    previousInput.focus();
                }
            }

            if (event.key === "ArrowLeft" && index > 0) {
                inputs[index - 1].focus();
            }

            else if (event.key === "ArrowRight" && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });
    });
}
console.log(wordToGess);
const gessButton = document.querySelector(".check");
gessButton.addEventListener("click", handelGess);
// check the letter
function handelGess() {
    let success = true;
    for (let i = 1; i <= numberOfletters; i++) {
        const inputfield = document.querySelector(`#gess-${currentTry}-letter-${i}`);

        inputfield.classList.remove("letter-correct", "letter-correct-not-in", "letter-incorrect");

        const letter = inputfield.value.toUpperCase();
        if (letter === wordToGess[i - 1]) {
            inputfield.classList.add("letter-correct");
        } else if (wordToGess.includes(letter) && letter !== "") {
            inputfield.classList.add("letter-correct-not-in");
            success = false;
        } else {
            inputfield.classList.add("letter-incorrect");
            success = false;
        }
    }


    if (success === true) {
        messagearea.innerHTML = `<span>Congratulations!</span><p>You guessed the word!</p>`;
        let disabledDivs = document.querySelectorAll(".inputs div");
        disabledDivs.forEach(div => div.classList.add("disabled"));
        gessButton.disabled = true;
        gessButton.classList.add("disabled");
    } else {

        document.querySelector(`.try-${currentTry}`).classList.add("disabled");

        currentTry++;
        if (currentTry <= numberOfTries) {
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled");

            document.querySelectorAll(`.try-${currentTry} input`).forEach(input => input.disabled = false);

            document.querySelector(`#gess-${currentTry}-letter-1`).focus();
        } else {
            messagearea.innerHTML = `<span>Game Over!</span><p>The word was: ${wordToGess}</p>`;
            gessButton.disabled = true;
            gessButton.classList.add("disabled");

        }
    }
}

function getHint() {
    if (numberOfHints > 0) {
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    }
    if (numberOfHints === 0) {
        hintButton.disabled = true;
        hintButton.classList.add("disabled");
    }
    const enabledInputs = document.querySelectorAll("input:not([disabled])");

    const emptyInputs = Array.from(enabledInputs).filter(input => input.value === "");


    if (emptyInputs.length > 0) {
        const randomIndex = [Math.floor(Math.random() * emptyInputs.length)];
        const randomInput = emptyInputs[randomIndex];
        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
        
        if (indexToFill !== -1) {

            randomInput.value = wordToGess[indexToFill].toUpperCase();
        }

    }
}
window.onload = function () {
    generateInputs();
};