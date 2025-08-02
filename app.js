/*-------------------------------- Constants --------------------------------*/
const display = document.querySelector('.display');
let current = '';
let prev = '';
let op = '';

const calculator = document.querySelector('#calculator');
calculator.addEventListener('click', (event) => {
  const val = event.target.innerText;

  if (event.target.classList.contains('number')) {
    current += val;
    display.textContent = current;
  } else if (['+', '-', '*', '/'].includes(val)) {
    op = val;
    prev = current;
    current = '';
  } else if (val === '=') {
    if (prev && current && op) {
      let result = '';
      if (op === '+') result = Number(prev) + Number(current);
      if (op === '-') result = Number(prev) - Number(current);
      if (op === '*') result = Number(prev) * Number(current);
      if (op === '/') result = (current !== '0' ? Number(prev) / Number(current) : 'Err');
      display.textContent = result;
      current = result.toString();
      prev = '';
      op = '';
    }
  } else if (val === 'C') {
    current = '';
    prev = '';
    op = '';
    display.textContent = '';
  }
});

/*-------------------------------- Variables --------------------------------*/

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
