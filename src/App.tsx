import { useState } from 'react'
import './App.css'
import Calculator from './components/Calculator'
import RomanNumeral from './components/RomanNumeral'

function App() {
  const [isRoman, setIsRoman] = useState(false);

  return (
    <>
      <div className="text-center mt-3">
        <button 
          className="btn btn-info"
          onClick={() => setIsRoman(!isRoman)}
        >
          Switch to {isRoman ? 'Standard' : 'Roman Numeral'} Calculator
        </button>
      </div>
      {isRoman ? <RomanNumeral /> : <Calculator />}
    </>
  )
}

export default App
