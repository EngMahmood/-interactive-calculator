const display = document.getElementById("display");
const clearBtn = document.getElementById("btn-clear");
const backBtn = document.getElementById("btn-back");
const equalsBtn = document.getElementById("btn-equals");
const numberBtns = document.querySelectorAll(".key-num");
const operatorBtns = document.querySelectorAll(".key-op");

let currentInput = "0";
let previousInput = "";
let operator = "";

function updateDisplay() {
  display.textContent = currentInput;
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = "";
  updateDisplay();
}

function deleteLast() {
  if (currentInput === "Error") {
    clearAll();
    return;
  }

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

function addNumber(num) {
  if (currentInput === "Error") {
    currentInput = "0";
  }

  if (num === "." && currentInput.includes(".")) {
    return;
  }

  if (currentInput === "0" && num !== ".") {
    currentInput = num;
  } else {
    currentInput = currentInput + num;
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === "Error") {
    return;
  }

  if (operator !== "" && previousInput !== "") {
    calculate();
  }

  previousInput = currentInput;
  operator = op;
  currentInput = "0";
}

function calculate() {
  if (previousInput === "" || operator === "") {
    return;
  }

  const first = parseFloat(previousInput);
  const second = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;
    case "-":
      result = first - second;
      break;
    case "*":
      result = first * second;
      break;
    case "/":
      if (second === 0) {
        currentInput = "Error";
        previousInput = "";
        operator = "";
        updateDisplay();
        return;
      }
      result = first / second;
      break;
    case "%":
      result = first % second;
      break;
    default:
      return;
  }

  currentInput = String(result);
  previousInput = "";
  operator = "";
  updateDisplay();
}

for (const btn of numberBtns) {
  btn.addEventListener("click", () => {
    addNumber(btn.textContent);
  });
}

for (const btn of operatorBtns) {
  btn.addEventListener("click", () => {
    chooseOperator(btn.textContent);
  });
}

clearBtn.addEventListener("click", clearAll);
backBtn.addEventListener("click", deleteLast);
equalsBtn.addEventListener("click", calculate);

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    addNumber(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/" || key === "%") {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === "Backspace") {
    deleteLast();
  }
});
