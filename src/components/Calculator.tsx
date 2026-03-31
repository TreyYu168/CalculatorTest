import { useEffect } from 'react';
import { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');

  const handleNumberClick = (num: string) => {
    if (display === '0') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleClearClick = () => {
    setDisplay('0')
  }

  const handleDeleteClick = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }    
  const handleOperationClick = (operation: string) => {
    // Check if the last character is an operator, if so replace it, otherwise append
    const lastChar = display.slice(-1);
    const operators = ['+', '-', '*', '/'];
    if (display !== '0') {
      if (operators.includes(lastChar)) {
        setDisplay(display.slice(0, -1) + operation);
      } else {
        setDisplay(display + operation);
      }
    }
  }
  
  const handleEqualClick = () => {
    try {
      const tokens = display.match(/(\d+\.?\d*|[+\-*/])/g);
      
      if (!tokens || tokens.length === 0) {
        return;
      }
      
      if (['+', '-', '*', '/'].includes(tokens[tokens.length - 1])) {
        tokens.pop();
      }
      
      const expression = tokens.join('');
      const result = eval(expression);
      
      if (!isFinite(result)) {
        setDisplay('Error');
      } else {
        setDisplay(parseFloat(result.toFixed(10)).toString());
      }
    } catch (error) {
      setDisplay('Error');
    }
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = event.key;
      if (key >= '0' && key <= '9') {
        handleNumberClick(key);
      } else if (key === '.') {
        handleNumberClick('.');
      } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        handleOperationClick(key);
      } else if (key === 'Enter' || key === '=') {
        handleEqualClick();
      } else if (key === 'Escape') {
        handleClearClick();
      } else if (key === 'Backspace') {
        handleDeleteClick();
      } else if (key === 'c' || key === 'C') {
        handleClearClick();
      }
    }
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    }
  })


  return (
    <div className="container mt-5">
      <div className="card shadow calculator-container">
        <div className="card-body">
          <div className="bg-dark text-white text-end p-3 mb-3 rounded calculator-display">
            {display}
          </div>
          <div className="row g-2">
            <div className="col-6">
              <button className="btn btn-secondary w-100" onClick={() => handleClearClick()}>C</button>
            </div>
            <div className="col-3">
              <button className="btn btn-secondary w-100" onClick={() => handleDeleteClick()}>DEL</button>
            </div>
            <div className="col-3">
              <button className="btn btn-warning w-100" onClick={() => handleOperationClick('/')}>/</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('7')}>7</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('8')}>8</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('9')}>9</button>
            </div>
            <div className="col-3">
              <button className="btn btn-warning w-100" onClick={() => handleOperationClick('*')}>*</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('4')}>4</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('5')}>5</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('6')}>6</button>
            </div>
            <div className="col-3">
              <button className="btn btn-warning w-100" onClick={() => handleOperationClick('-')}>-</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('1')}>1</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('2')}>2</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('3')}>3</button>
            </div>
            <div className="col-3">
              <button className="btn btn-warning w-100" onClick={() => handleOperationClick('+')}>+</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('.')}>.</button>
            </div>
            <div className="col-3">
              <button className="btn btn-light w-100" onClick={() => handleNumberClick('0')}>0</button>
            </div>
            <div className="col-6">
              <button className="btn btn-primary w-100" onClick={() => handleEqualClick()}>=</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
