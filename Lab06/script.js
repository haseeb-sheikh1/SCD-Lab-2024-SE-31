const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let justEvaluated = false;

function updateDisplay(value) {
  display.value = value || "0";
}

function inputDigit(digit) {
  if (justEvaluated || display.value === "Error") {
    expression = "";
    justEvaluated = false;
  }

  expression += digit;
  updateDisplay(expression);
}

function inputDecimal() {
  if (justEvaluated || display.value === "Error") {
    expression = "0.";
    justEvaluated = false;
    updateDisplay(expression);
    return;
  }

  const lastPart = expression.split(/[+\-*/]/).pop().trim();
  if (!lastPart.includes(".")) {
    expression += lastPart === "" ? "0." : ".";
    updateDisplay(expression);
  }
}

function handleOperator(op) {
  if (display.value === "Error") {
    clearAll();
    return;
  }

  justEvaluated = false;

  if (expression === "") {
    expression = "0 " + op + " ";
  } else if (/[+\-*/]\s*$/.test(expression)) {
    expression = expression.replace(/[+\-*/]\s*$/, op + " ");
  } else {
    expression += " " + op + " ";
  }

  updateDisplay(expression);
}

function handleEquals() {
  if (expression === "" || /[+\-*/]\s*$/.test(expression)) {
    return;
  }

  try {
    const result = Function('"use strict"; return (' + expression + ')')();

    if (!isFinite(result) || isNaN(result)) {
      updateDisplay("Error");
      expression = "";
    } else {
      const formatted = String(parseFloat(result.toPrecision(12)));
      updateDisplay(formatted);
      expression = formatted;
      justEvaluated = true;
    }
  } catch {
    updateDisplay("Error");
    expression = "";
  }
}

function clearEntry() {
  if (justEvaluated || display.value === "Error") {
    clearAll();
    return;
  }
  expression = expression.replace(/\s*[0-9.]+\s*$/, "");
  updateDisplay(expression || "0");
}

function clearAll() {
  expression = "";
  justEvaluated = false;
  updateDisplay("0");
}

// Button click listeners
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const { value, operator, action } = button.dataset;

    if (value !== undefined) {
      value === "." ? inputDecimal() : inputDigit(value);
    } else if (operator !== undefined) {
      handleOperator(operator);
    } else if (action === "ce") {
      clearEntry();
    } else if (action === "c") {
      clearAll();
    } else if (action === "equals") {
      handleEquals();
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    inputDigit(e.key);
  } else if (e.key === ".") {
    inputDecimal();
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    handleOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    handleEquals();
  } else if (e.key === "Escape") {
    clearAll();
  } else if (e.key === "Delete") {
    clearEntry();
  } else if (e.key === "Backspace" && !justEvaluated && display.value !== "Error") {
    expression = expression.trimEnd().slice(0, -1).trimEnd();
    updateDisplay(expression || "0");
  }
});
