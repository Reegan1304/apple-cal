let currentNumber = '0';
let previousNumber = '';
let operation = null;
let shouldResetScreen = false;
let lastButtonWasOperation = false;
let calculationComplete = false;

const display = document.querySelector('.result');
const operationDisplay = document.querySelector('.operation-display');

function updateDisplay() {
    if (currentNumber.length > 10) {
        display.style.fontSize = '40px';
    } else {
        display.style.fontSize = '80px';
    }
    display.textContent = formatNumber(currentNumber);
    updateOperationDisplay();
}

function formatNumber(num) {
    const number = parseFloat(num);
    if (number === Infinity || isNaN(number)) return 'Error';
    if (Math.abs(number) >= 1e9) return number.toExponential(3);
    return number.toString().slice(0, 11);
}

function updateOperationDisplay() {
    if (operation && previousNumber) {
        operationDisplay.textContent = `${formatNumber(previousNumber)} ${operation}`;
    } else {
        operationDisplay.textContent = '';
    }
}

function appendNumber(number) {
    if (calculationComplete) {
        currentNumber = '0';
        previousNumber = '';
        calculationComplete = false;
    }
    
    if (shouldResetScreen || currentNumber === '0') {
        currentNumber = '';
        shouldResetScreen = false;
    }
    
    if (number === '.' && currentNumber.includes('.')) return;
    if (currentNumber.length >= 9) return;
    
    currentNumber += number;
    lastButtonWasOperation = false;
    updateDisplay();
}

function clearDisplay() {
    currentNumber = '0';
    previousNumber = '';
    operation = null;
    lastButtonWasOperation = false;
    calculationComplete = false;
    updateDisplay();
}

function toggleSign() {
    currentNumber = (parseFloat(currentNumber) * -1).toString();
    updateDisplay();
}

function percentage() {
    currentNumber = (parseFloat(currentNumber) / 100).toString();
    updateDisplay();
}

function operation(op) {
    if (lastButtonWasOperation) {
        operation = op;
        updateDisplay();
        return;
    }

    if (operation !== null && previousNumber !== '') {
        calculate(false);
    }

    previousNumber = currentNumber;
    operation = op;
    shouldResetScreen = true;
    lastButtonWasOperation = true;
    calculationComplete = false;
    updateDisplay();
    
    // Update active state of operation buttons
    document.querySelectorAll('.orange').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function calculate(isEquals = true) {
    if (operation === null || (shouldResetScreen && !previousNumber)) return;
    
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    let result;
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = current !== 0 ? prev / current : 'Error';
            break;
        default:
            return;
    }
    
    if (result === 'Error') {
        currentNumber = result;
    } else {
        // Improve precision and handle floating point errors
        result = Math.round(result * 1e10) / 1e10;
        currentNumber = result.toString();
    }
    
    if (isEquals) {
        previousNumber = '';
        operation = null;
        calculationComplete = true;
        document.querySelectorAll('.orange').forEach(btn => btn.classList.remove('active'));
    } else {
        previousNumber = currentNumber;
    }
    
    shouldResetScreen = true;
    lastButtonWasOperation = false;
    updateDisplay();
}

// Initialize display
updateDisplay();