window.addEventListener('DOMContentLoaded', () => {
    const resultInput = document.getElementById('result');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '0';
    let operator = null;
    let previousInput = null;

    function updateDisplay() {
        resultInput.value = currentInput;
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;

            if (value === 'clear') {
                currentInput = '0';
                operator = null;
                previousInput = null;
            } else if (value === 'delete') {
                currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
            } else if (value === '.') {
                if (!currentInput.includes('.')) currentInput += '.';
            } else if (['+', '-', '*', '/', '%'].includes(value)) {
                if (operator && previousInput !== null) calculate();
                operator = value;
                previousInput = currentInput;
                currentInput = '0';
            } else if (value === '=') {
                calculate();
            } else if (!isNaN(value)) {
                currentInput = currentInput === '0' ? value : currentInput + value;
            }

            updateDisplay();
        });
    });

    function calculate() {
        if (!operator || previousInput === null) return;

        const a = parseFloat(previousInput);
        const b = parseFloat(currentInput);
        let result;

        switch (operator) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/': result = b === 0 ? 'Помилка' : a / b; break;
            case '%': result = (a / 100) * b; break;
        }

        currentInput = result.toString();
        operator = null;
        previousInput = null;
    }

    updateDisplay();
});
