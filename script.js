const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll(".numberBtn");
const operatorBtn = document.querySelectorAll(".operatorBtn");
const equalsBtn = document.getElementById("equalsBtn");
const clearBtn = document.getElementById("clearBtn");

let firstNumber = null;
let operator = null;
let secondNumber = null;
let waitingForSecondNumber = false;

numberButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const buttonValue = button.textContent;

    if (display.value === "0" || display.value === "" || waitingForSecondNumber){
        display.value = buttonValue;
        waitingForSecondNumber = false;
    }
    else
    {
        display.value += buttonValue;
        
    }
    



});
});


operatorBtn.forEach(function(button){
    button.addEventListener("click", function(){
        let result;

        if(firstNumber != null && operator !== null && !waitingForSecondNumber){
        secondNumber = Number(display.value);
            if (operator == "+"){
        result = firstNumber + secondNumber;
    }
    else if(operator == "-"){
        result = firstNumber - secondNumber;
    }
    else if(operator == "*"){
        result = firstNumber * secondNumber;
    }
    else if(operator == "/"){
        result = firstNumber / secondNumber;
    }
    firstNumber = result;
    display.value = result;
}
    else {
        firstNumber = Number(display.value);
    }
    operator = button.textContent;
    waitingForSecondNumber = true;

    });

});

equalsBtn.addEventListener("click", function(){
    if (display.value == "") return;
    secondNumber = Number(display.value);
    let result;
    if (operator == "+"){
        result = firstNumber + secondNumber;
    }
    else if(operator == "-"){
        result = firstNumber - secondNumber;
    }
    else if(operator == "*"){
        result = firstNumber * secondNumber;
    }
    else if(operator == "/"){
        result = firstNumber / secondNumber;
    }
    else {
        firstNumber = Number(display.value);
    }
    display.value = result;
});


clearBtn.addEventListener("click", function() {
    display.value = "";
    firstNumber = null;
    secondNumber = null;
    operator = null;

});



