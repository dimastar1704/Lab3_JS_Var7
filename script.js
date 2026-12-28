const expressionInput = document.getElementById("expression");
const resultInput = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let currentExpression = "";

function isOperator(ch) {
  return ch === "+" || ch === "-" || ch === "*" || ch === "/";
}

function appendValue(val) {
  const lastChar = currentExpression.slice(-1);

  if (isOperator(val)) {
    if (currentExpression === "" && val !== "-") {
      return;
    }
    if (isOperator(lastChar)) {
      currentExpression = currentExpression.slice(0, -1) + val;
      expressionInput.value = currentExpression;
      return;
    }
  }

  if (val === ".") {
    const parts = currentExpression.split(/[+\-*/]/);
    const lastNumber = parts[parts.length - 1];
    if (lastNumber.includes(".")) {
      return;
    }
    if (lastNumber === "") {
      currentExpression += "0";
    }
  }

  currentExpression += val;
  expressionInput.value = currentExpression;
}

function calculateExpression() {
  if (!currentExpression) {
    resultInput.value = "0";
    return;
  }

  const cleaned = currentExpression.replace(/[+\-*/.]+$/, "");
  if (!cleaned) {
    resultInput.value = "Помилка";
    return;
  }

  if (!/^[0-9+\-*/.\s]+$/.test(cleaned)) {
    resultInput.value = "Помилка";
    return;
  }

  try {
    const value = Function("return (" + cleaned + ")")();
    if (!isFinite(value) || isNaN(value)) {
      resultInput.value = "Помилка (ділення на 0)";
    } else {
      resultInput.value = Number(value.toFixed(10)).toString();
    }
  } catch (e) {
    resultInput.value = "Помилка";
  }
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      currentExpression = "";
      expressionInput.value = "";
      resultInput.value = "";
    } else if (action === "backspace") {
      currentExpression = currentExpression.slice(0, -1);
      expressionInput.value = currentExpression;
    } else if (action === "equals") {
      calculateExpression();
    } else if (value) {
      appendValue(value);
    }
  });
});