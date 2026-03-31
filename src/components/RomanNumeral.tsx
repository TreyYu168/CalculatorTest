import { useState, useEffect } from 'react';
import './Calculator.css';
import RomanNumeralValidation from '../utility/RomanNumeralValidation'
import RomanNumeralUtilities from '../utility/RomanNumeralUtilities'

const RomanNumeral = () => {
  const romanNumeralValidation: RomanNumeralValidation = new RomanNumeralValidation()
  const romanNumeralUtilities: RomanNumeralUtilities = new RomanNumeralUtilities()
  const [display, setDisplay] = useState('0');
  const [isInvalid, setIsInvalid] = useState(false);
  const [isInvalidResult, setIsInvalidResult] = useState(false);
  const [numericValue, setNumericValue] = useState(0);
  const [isRomanMode, setIsRomanMode] = useState(true);

  const handleRomanClick = (numeral: string) => {
    if (display === '0') {
      setDisplay(numeral);
    } else {
      setDisplay(display + numeral);
    }
  };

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
    if (!romanNumeralValidation.isValid(display)) { return }
    if (display !== '0') {
      if (operators.includes(lastChar)) {
        setDisplay(display.slice(0, -1) + operation);
      } else {
        setDisplay(display + operation);
      }
    }
  }

  const handleEqualClick = () => {
    if (isRomanMode) { 
      setDisplay(romanNumeralUtilities.toRomanNumeral(numericValue))
    } else {
      setDisplay(numericValue.toFixed(0).toString())
    }
  }

  const evaluateEquation = (equation: string) => {
    if (['+', '-', '*', '/'].includes(equation.slice(-1))) {
      equation = equation.slice(0,-1);
    }
    try {
      const result = eval(equation);
      
      if (!isFinite(result)) {
        setDisplay('Error');
        setNumericValue(0)
        
      } else {
        setNumericValue(parseFloat(result.toFixed(10)));
      }
    } catch (error) {
      setDisplay('Error');
      setNumericValue(0)
    }
  }

  useEffect(() => {
    if ( !isRomanMode ) { 
      evaluateEquation(display) 
      return
    }
    setIsInvalid(false);
    setIsInvalidResult(false);

    const operands = display.split(/[+\-*/]/).filter(op => op.length > 0);
    const operators = display.match(/[+\-*/]/g) || [];
    let allValid = true;
    let totalValue = 0;
    
    if (display === '0') {
      setNumericValue(0);
      return;
    }
    
    for (const operand of operands) {
      if (!romanNumeralValidation.isValid(operand)) {
        allValid = false;
        break;
      }
    }
    
    if (!allValid) {
      setIsInvalid(true);
      setNumericValue(0);
    } else {
      if (operands.length === 1) {
        totalValue = romanNumeralUtilities.fromRomanNumeral(operands[0]); 
      } else {
        const numberOperands = operands.map(element => romanNumeralUtilities.fromRomanNumeral(element))
        let evalString = '' 
        for(let i = 0; i < operands.length; i++) {
          evalString += numberOperands[i]
          evalString += operators[i] || '';
        }

        try {
          if (['+', '-', '*', '/'].includes(evalString.slice(-1))) {
            evalString = evalString.slice(0,-1);
          }
          const result = eval(evalString)
          if (result < 0 || result > 3999) {
            setIsInvalidResult(true)
          }
          totalValue = result.toString();
        } catch (error) {
          setDisplay('Error');
        }
      }
      
      setNumericValue(totalValue);
    }
  }, [display])
  
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow calculator-container">
            <div className="card-body">
              <div className="position-relative">
                <div className="bg-dark text-white text-end p-3 mb-3 rounded calculator-display">
                  {display}
                </div>
                {isInvalid && (
                  <div className="tooltip-custom">
                    Invalid Input
                  </div>
                )}
                {isInvalidResult && (
                  <div className="tooltip-custom">
                    Invalid equation, result cannot be less than or equal to 0 or greater than 3999
                  </div>
                )}
              </div>
              <div className="row g-2">
                <div className="col-9">
                  <div className="row g-2">
                    <div className="col-6">
                      <button className="btn btn-secondary w-100" onClick={() => handleClearClick()}>C</button>
                    </div>
                    <div className="col-6">
                      <button className="btn btn-secondary w-100" onClick={() => handleDeleteClick()}>DEL</button>
                    </div>
                    {isRomanMode ? (
                      <>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('I')}>I</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('V')}>V</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('X')}>X</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('L')}>L</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('C')}>C</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('D')}>D</button>
                        </div>
                        <div className="col-12">
                          <button className="btn btn-light w-100" onClick={() => handleRomanClick('M')}>M</button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('1')}>1</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('2')}>2</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('3')}>3</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('4')}>4</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('5')}>5</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('6')}>6</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('7')}>7</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('8')}>8</button>
                        </div>
                        <div className="col-4">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('9')}>9</button>
                        </div>
                      </>
                    )}
                    {isRomanMode ? (
                      <div className="col-12">
                        <button className="btn btn-primary w-100" onClick={() => handleEqualClick()}>=</button>
                      </div>
                    ) : (
                      <>
                        <div className="col-6">
                          <button className="btn btn-light w-100" onClick={() => handleNumberClick('0')}>0</button>
                        </div>
                        <div className="col-6">
                          <button className="btn btn-primary w-100" onClick={() => handleEqualClick()}>=</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="col-3">
                  <div className="d-flex flex-column gap-2">
                    <button className="btn btn-warning" onClick={() => handleOperationClick('+')}>+</button>
                    <button className="btn btn-warning" onClick={() => handleOperationClick('-')}>-</button>
                    <button className="btn btn-warning" onClick={() => handleOperationClick('*')}>*</button>
                    <button className="btn btn-warning" onClick={() => handleOperationClick('/')}>/</button>
                    <button className="btn btn-info" onClick={() => {setIsRomanMode(!isRomanMode); setDisplay("0"); setIsInvalid(false); setIsInvalidResult(false)}}>{isRomanMode ? '123' : 'ROM'}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card shadow mt-3">
            <div className="card-body">
              <h5 className="card-title">Limitations of Roman Numeral Calculator</h5>
              <ul>
                <li>Only Standard Roman Numeral Range is Supported (1-3999)</li>
                <li>Any results with decimals will be truncated to be an Integer</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow mb-3">
            <div className="card-body">
              <h5 className="card-title">Numeric Value</h5>
              <div className="bg-info text-white text-center p-4 rounded" style={{ fontSize: '2rem' }}>
                {numericValue}
              </div>
            </div>
          </div>
          <div className="card shadow">
            <div className="card-body">
              <h5 className="card-title">Roman Value</h5>
              <div className="bg-success text-white text-center p-4 rounded" style={{ fontSize: '2rem' }}>
                {numericValue > 0 && numericValue <= 3999 ? romanNumeralUtilities.toRomanNumeral(numericValue) : '-'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RomanNumeral;
