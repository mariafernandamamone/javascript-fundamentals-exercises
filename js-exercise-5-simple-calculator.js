const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");

const resultDisplay = document.getElementById("resultDisplay");

function showResult(message, isError = false) {
  resultDisplay.textContent = message;
  resultDisplay.classList.toggle('calculator__result--error', isError);
}

function calculate(operation) {
  const val1 = parseFloat(num1.value);
  const val2 = parseFloat(num2.value);

  let message = '';
  let result = 0;

  if (num1.value.trim() === '' || num2.value.trim() === '') {
    showResult('Please enter both numbers.', true);
    return;
  }

  switch (operation) {
    case "add":
      result = val1 + val2;
      message = `${val1} + ${val2} = ${result}`;
      break;

    case "subtract":
      result = val1 - val2;
      message = `${val1} - ${val2} = ${result}`;
      break;

    case "multiply":
      result = val1 * val2;
      message = `${val1} x ${val2} = ${result}`;
      break;

    case "divide": {
      if (val2 === 0) {
        showResult("You can't divide a number by 0.", true);
        return;
      }

        result = (val1 / val2).toFixed(2);
        message = `${val1} / ${val2} = ${result}`;
      break; 
    }
  }
  showResult(message);
}

addBtn.addEventListener('click', () => calculate('add'));
subtractBtn.addEventListener('click', () => calculate('subtract'));
multiplyBtn.addEventListener('click', () => calculate('multiply'));
divideBtn.addEventListener('click', () => calculate('divide'));