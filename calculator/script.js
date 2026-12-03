const currentEl = document.getElementById("current");
const previousEl = document.getElementById("previous");

let current = "0";        // abhi ka number
let previous = "";        // pehla number
let operator = null;      // add, subtract, multiply, divide
let resetNext = false;    // agla digit naya number shuru karega

const symbols = {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷"
};

// Screen update karta hai
function updateDisplay() {
    currentEl.textContent = current;
    previousEl.textContent = operator
        ? `${previous} ${symbols[operator]}`
        : "";
}

// Number daalna
function inputNumber(digit) {
    if (resetNext) {
        current = digit;
        resetNext = false;
    } else {
        current = current === "0" ? digit : current + digit;
    }
}

// Decimal point daalna
function inputDecimal() {
    if (resetNext) {
        current = "0.";
        resetNext = false;
        return;
    }
    if (!current.includes(".")) {
        current += ".";
    }
}

// Operator chunna (+, −, ×, ÷)
function chooseOperator(op) {
    if (current === "Error") return;

    // Agar pehle se operator hai aur number diya hai, to pehle calculation karo
    if (operator && !resetNext) {
        compute();
    }

    previous = current;
    operator = op;
    resetNext = true;
}

// Calculation karna
function compute() {
    if (!operator || resetNext) return;

    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    switch (operator) {
        case "add":
            result = a + b;
            break;
        case "subtract":
            result = a - b;
            break;
        case "multiply":
            result = a * b;
            break;
        case "divide":
            if (b === 0) {
                current = "Error";
                previous = "";
                operator = null;
                resetNext = true;
                return;
            }
            result = a / b;
            break;
    }

    // Floating point ki galti hatane ke liye
    current = String(parseFloat(result.toFixed(10)));
    previous = "";
    operator = null;
    resetNext = true;
}

// Percent
function percent() {
    if (current === "Error") return;
    current = String(parseFloat(current) / 100);
}

// Ek character delete karna
function deleteNumber() {
    if (resetNext || current === "Error") return;
    current = current.length > 1 ? current.slice(0, -1) : "0";
}

// Sab clear karna
function clearAll() {
    current = "0";
    previous = "";
    operator = null;
    resetNext = false;
}

// Button click handling
document.querySelector(".buttons").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;

    if (!action) {
        inputNumber(btn.textContent);
    } else {
        switch (action) {
            case "clear": clearAll(); break;
            case "delete": deleteNumber(); break;
            case "percent": percent(); break;
            case "decimal": inputDecimal(); break;
            case "equals": compute(); break;
            default: chooseOperator(action); // add, subtract, multiply, divide
        }
    }

    updateDisplay();
});

// Keyboard support
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (/^[0-9]$/.test(key)) inputNumber(key);
    else if (key === ".") inputDecimal();
    else if (key === "+") chooseOperator("add");
    else if (key === "-") chooseOperator("subtract");
    else if (key === "*") chooseOperator("multiply");
    else if (key === "/") { e.preventDefault(); chooseOperator("divide"); }
    else if (key === "%") percent();
    else if (key === "Enter" || key === "=") { e.preventDefault(); compute(); }
    else if (key === "Backspace") deleteNumber();
    else if (key === "Escape" || key === "Delete") clearAll();
    else return;

    updateDisplay();
});

// Shuru mein screen dikhao
updateDisplay();