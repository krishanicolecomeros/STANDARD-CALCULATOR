let firstNumber = null;
let operator = null;
let waitingSecond = false;

function pressNumber(num){
    let display = document.getElementById("display");

    if(waitingSecond){
        display.value = num;
        waitingSecond = false;
    }else{
        display.value = display.value === "" ? num : display.value + num;
    }
}

function setOperator(op){
    let display = document.getElementById("display");
    let inputValue = parseFloat(display.value);

    if(firstNumber === null){
        firstNumber = inputValue;
    }else if(operator){
        firstNumber = performCalculation(firstNumber, inputValue, operator);
        display.value = firstNumber;
    }

    operator = op;
    waitingSecond = true;
}

function calculate(){
    let display = document.getElementById("display");
    let secondNumber = parseFloat(display.value);

    if(operator !== null){
        let result = performCalculation(firstNumber, secondNumber, operator);
        display.value = result;

        firstNumber = result;
        operator = null;
        waitingSecond = true;
    }
}

function performCalculation(a, b, op){
    if(op === "+") return a + b;
    if(op === "-") return a - b;
    if(op === "*") return a * b;
    if(op === "/") return a / b;
}

function clearDisplay(){
    document.getElementById("display").value = "";
    firstNumber = null;
    operator = null;
    waitingSecond = false;
}

function developer(){
    alert("Developer Information:\n\nName: Krisha Nicole\nCourse: BSIT\nSubject: MSIT 114");
}

function application(){
    alert("Application Information:\n\nStandard Web Calculator\nBuilt using HTML, CSS, and JavaScript.");
}