class RomanNumeralUtilities {
    
    toRomanNumeral(num: number): string {
        if (num < 1 || num > 3999) {
            return 'Error';
        }

        const values = [
            { value: 1000, numeral: 'M' },
            { value: 900, numeral: 'CM' },
            { value: 500, numeral: 'D' },
            { value: 400, numeral: 'CD' },
            { value: 100, numeral: 'C' },
            { value: 90, numeral: 'XC' },
            { value: 50, numeral: 'L' },
            { value: 40, numeral: 'XL' },
            { value: 10, numeral: 'X' },
            { value: 9, numeral: 'IX' },
            { value: 5, numeral: 'V' },
            { value: 4, numeral: 'IV' },
            { value: 1, numeral: 'I' }
        ];

        let result = '';
        let remaining = num;

        for (const { value, numeral } of values) {
            while (remaining >= value) {
                result += numeral;
                remaining -= value;
            }
        }

        return result;
    }

    fromRomanNumeral(romanNumeral: string): number {
        const romanValues: { [key: string]: number } = {
            'I': 1,
            'V': 5,
            'X': 10,
            'L': 50,
            'C': 100,
            'D': 500,
            'M': 1000
        };

        let total = 0;

        for (let i = 0; i < romanNumeral.length; i++) {
            const current = romanValues[romanNumeral[i]];
            const next = romanValues[romanNumeral[i + 1]];

            if (next && current < next) {
                total -= current;
            } else {
                total += current;
            }
        }

        return total;
    }
}
export default RomanNumeralUtilities;