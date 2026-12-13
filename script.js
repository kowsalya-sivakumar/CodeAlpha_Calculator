
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
    display.value = expression || "0";
}

function calculate() {
    try {
        if (!expression || !/^[0-9+\-*/%.() ]+$/.test(expression)) {
            return;
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            display.value = "Error";
            expression = "";
            return;
        }

        expression = String(Number(result.toFixed(10)));
        updateDisplay();

    } catch {
        display.value = "Error";
        expression = "";
    }
}

function handleInput(value) {
    if (value === "AC") {
        expression = "";
        updateDisplay();
        return;
    }

    if (value === "DEL") {
        expression = expression.slice(0, -1);
        updateDisplay();
        return;
    }

    if (value === "=") {
        calculate();
        return;
    }

    if (display.value === "Error") {
        expression = "";
    }

    expression += value;
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.dataset.value);
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.+\-*/%]$/.test(key)) {
        handleInput(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        handleInput("DEL");
    } else if (key === "Escape") {
        handleInput("AC");
    }
});

updateDisplay();
