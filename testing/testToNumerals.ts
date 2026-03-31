import RomanNumeralValidation from '../src/utility/RomanNumeralValidation.js';
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const validator = new RomanNumeralValidation();

console.log('Converting numbers 1-3999 to Roman numerals...\n');

const results: string[] = ['Number,RomanNumeral,Valid'];
let validCount = 0;
let invalidCount = 0;

for (let num = 1; num <= 3999; num++) {
  const romanNumeral = validator.toRomanNumeral(num);
  const isValid = validator.isValid(romanNumeral);
  results.push(`${num},${romanNumeral},${isValid}`);
  
  if (isValid) {
    validCount++;
  } else {
    invalidCount++;
  }
  
  // Log progress every 500 numbers
  if (num % 500 === 0) {
    console.log(`Processed ${num} numbers...`);
  }
}

console.log('\n=== Conversion Complete ===');
console.log(`Total numbers converted: 3999`);
console.log(`Valid: ${validCount}`);
console.log(`Invalid: ${invalidCount}`);

// Write results to CSV
const resultsPath = join(__dirname, 'toNumerals.csv');
writeFileSync(resultsPath, results.join('\n'), 'utf-8');
console.log(`\nResults written to ${resultsPath}`);
