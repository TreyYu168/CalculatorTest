# Roman Numeral Calculator

A React + TypeScript calculator application that supports both standard numeric input and Roman numeral input with real-time validation and conversion.

## Features

### Dual Input Modes
- **Roman Numeral Mode**: Input calculations using Roman numerals (I, V, X, L, C, D, M)
- **Standard Mode**: Traditional numeric calculator (0-9)
- Toggle between modes with a single button click

### Real-Time Validation
- Validates Roman numeral syntax and structure
- Checks for invalid patterns (e.g., IIII, VV, improper subtractive notation)
- Enforces proper ordering rules
- Displays error tooltips for invalid input

### Live Conversion Display
- **Numeric Value**: Shows the decimal equivalent of Roman numerals
- **Roman Value**: Converts calculation results back to Roman numerals
- Supports values from 1 to 3999

### Calculator Operations
- Basic arithmetic: addition (+), subtraction (-), multiplication (*), division (/)
- Clear (C) and Delete (DEL) functions
- Respects operator precedence in calculations

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:TreyYu168/CalculatorTest.git
cd calculatortest
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
├── components/
│   ├── Calculator.tsx       # Standard calculator component
│   ├── Calculator.css       # Calculator styling
│   └── RomanNumeral.tsx     # Roman numeral calculator component
├── utility/
│   ├── RomanNumeralValidation.tsx  # Validation logic
│   └── RomanNumeralUtilities.tsx   # Conversion utilities
├── App.tsx                  # Main app component
└── main.tsx                 # Application entry point
```

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Bootstrap** - CSS framework for styling

## Roman Numeral Rules

This calculator enforces standard Roman numeral conventions:
- Valid numerals: I (1), V (5), X (10), L (50), C (100), D (500), M (1000)
- Subtractive notation: IV (4), IX (9), XL (40), XC (90), CD (400), CM (900)
- No more than three consecutive identical numerals
- Proper descending order with valid subtractive pairs
