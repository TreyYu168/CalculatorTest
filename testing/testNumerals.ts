import RomanNumeralValidation from '../src/utility/RomanNumeralValidation.js';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const validator = new RomanNumeralValidation();

// Read the CSV file
const csvPath = join(__dirname, 'NumeralTest.csv');
const csvContent = readFileSync(csvPath, 'utf-8');

// Split by commas and trim whitespace
const numerals = csvContent.split(',').map(n => n.trim()).filter(n => n.length > 0);

console.log(`Testing ${numerals.length} Roman numerals...\n`);

let validCount = 0;
let invalidCount = 0;
const results: string[] = ['Numeral,Valid'];

numerals.forEach((numeral, index) => {
  const isValid = validator.isValid(numeral);
  
  results.push(`${numeral},${isValid}`);
  
  if (isValid) {
    validCount++;
  } else {
    invalidCount++;
  }
  
  // Log progress every 100 numerals
  if ((index + 1) % 100 === 0) {
    console.log(`Processed ${index + 1} numerals...`);
  }
});

console.log('\n=== Test Results ===');
console.log(`Total numerals tested: ${numerals.length}`);
console.log(`Valid: ${validCount}`);
console.log(`Invalid: ${invalidCount}`);

// Write results to CSV
const resultsPath = join(__dirname, 'results.csv');
writeFileSync(resultsPath, results.join('\n'), 'utf-8');
console.log(`\nResults written to ${resultsPath}`);

