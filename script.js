
const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstValue = null;
let operator = null;
let waitingForNext = false;

function updateDisplay() {
    display.value = currentInput;
}

function calculate(a, b, op) {
    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? "Error" : a / b;
        default:
            return b;
    }
}

function formatResult(value) {
    if (!Number.isFinite(value)) return "Error";
    return String(Number(value.toPrecision(12)));
}

function enterNumber(number) {
    if (currentInput === "Error" || waitingForNext) {
        currentInput = number;
        waitingForNext = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }
    updateDisplay();
}

function enterDecimal() {
    if (currentInput === "Error" || waitingForNext) {
        currentInput = "0.";
        waitingForNext = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }
    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (currentInput === "Error") return;

    const inputValue = Number(currentInput);

    if (operator && !waitingForNext) {
        const result = calculate(firstValue, inputValue, operator);

        if (result === "Error") {
            currentInput = "Error";
            firstValue = null;
            operator = null;
            updateDisplay();
            return;
        }

        currentInput = formatResult(result);
        firstValue = result;
        updateDisplay();
    } else {
        firstValue = inputValue;
    }

    operator = nextOperator;
    waitingForNext = true;
}

function showResult() {
    if (operator === null || waitingForNext) return;

    const secondValue = Number(currentInput);
    const result = calculate(firstValue, secondValue, operator);

    currentInput = result === "Error"
        ? "Error"
        : formatResult(result);

    firstValue = null;
    operator = null;
    waitingForNext = true;
    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    firstValue = null;
    operator = null;
    waitingForNext = false;
    updateDisplay();
}

function backspace() {
    if (currentInput === "Error" || waitingForNext) {
        currentInput = "0";
        waitingForNext = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }
    updateDisplay();
}

buttons.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
    } else if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    } else {
        switch (button.dataset.action) {
            case "clear":
                clearCalculator();
                break;
            case "backspace":
                backspace();
                break;
            case "decimal":
                enterDecimal();
                break;
            case "equals":
                showResult();
                break;
        }
    }
});

updateDisplay();

