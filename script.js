// Welcome Message

let helloButton = document.getElementById("helloButton");
let nameInput = document.getElementById("nameInput");
let welcomeMessage = document.getElementById("welcomeMessage");

helloButton.addEventListener("click", function() {

    let userName = nameInput.value.trim();

    if (userName !== "") {
        welcomeMessage.textContent = "Hello " + userName + " ♡";
    } else {
        welcomeMessage.textContent = "Please enter your name!";
    }

});


// Counter

let counterValue = document.getElementById("counterValue");

let increaseButton = document.getElementById("increaseButton");
let decreaseButton = document.getElementById("decreaseButton");
let resetButton = document.getElementById("resetButton");

let number = 0;

// Increase Number

increaseButton.addEventListener("click", function() {

    number++;

    counterValue.textContent = number;

});

// Decrease Number

decreaseButton.addEventListener("click", function() {

    number--;

    counterValue.textContent = number;

});

// Reset Number

resetButton.addEventListener("click", function() {

    number = 0;

    counterValue.textContent = number;

});


// Change Background

let blueButton = document.getElementById("blueButton");
let pinkButton = document.getElementById("pinkButton");
let whiteButton = document.getElementById("whiteButton");

// Blue Background

blueButton.addEventListener("click", function() {

    document.body.style.backgroundColor = "#dceeff";

});

// Pink Background

pinkButton.addEventListener("click", function() {

    document.body.style.backgroundColor = "#fce4ef";

});

// White Background

whiteButton.addEventListener("click", function() {

    document.body.style.backgroundColor = "#ffffff";

});