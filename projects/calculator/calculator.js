const addBtn = document.querySelector('#ad');
const subtractBtn = document.querySelector('#subtract');
const multiplyBtn = document.querySelector('#multiply');
const divideBtn = document.querySelector('#divide');
const number1El = document.querySelector('#number1');
const number2El = document.querySelector('#number2');
const resultEl = document.querySelector('#result');
const clearBtn = document.querySelector('#clear');

function calculate(operation) {
  const num1 = Number(number1El.value);
  const num2 = Number(number2El.value);

  if (number1El.value.trim() === '' || number2El.value.trim() === '') {
    resultEl.textContent = 'Please enter both numbers';
  } else if (isNaN(num1) || isNaN(num2)) {
    resultEl.textContent = 'Please Enter A Valid Input';
  } else {
    let result;
    switch (operation) {
      case 'ad':
        result = num1 + num2;
        break;
      case 'subtract':
        result = num1 - num2;
        break;
      case 'multiply':
        result = num1 * num2;
        break;
      case 'divide':
        if (num2 === 0) {
          result = "Can't Divide By 0";
        } else {
          result = num1 / num2;
        }
        break;
      default:
        result = '';
        break;
    }
    // hide floating-point noise such as 0.1 + 0.2 = 0.30000000000000004
    resultEl.textContent =
      typeof result === 'number' ? parseFloat(result.toPrecision(12)) : result;
  }
}

addBtn.addEventListener('click', () => {
  calculate('ad');
});

subtractBtn.addEventListener('click', () => {
  calculate('subtract');
});

divideBtn.addEventListener('click', () => {
  calculate('divide');
});
multiplyBtn.addEventListener('click', () => {
  calculate('multiply');
});

clearBtn.addEventListener('click', () => {
  resultEl.textContent = '';
  number1El.value = '';
  number2El.value = '';
});
