class RomanNumeralValidation {

    overMaxValue(currentValue: number): boolean {
        return currentValue > 3999
    }

    moreThan3Repeat(currentDisplay: string): boolean {
        return /(I{4,}|V{4,}|X{4,}|L{4,}|C{4,}|D{4,}|M{4,})/.test(currentDisplay);
    }

    invalidRepeats(currentDisplay: string): boolean {
        const invalidPattern = /DD|LL|VV/;
        return invalidPattern.test(currentDisplay);
    }

    invalidOrdering(currentDisplay: string): boolean {
        const romanValues: { [key: string]: number } = {
            'I': 1,
            'V': 5,
            'X': 10,
            'L': 50,
            'C': 100,
            'D': 500,
            'M': 1000
        };

        const validSubtractive = ['IV', 'IX', 'XL', 'XC', 'CD', 'CM'];
        let maxValueSeen = Infinity;

        for (let i = 0; i < currentDisplay.length; i++) {
            const current = currentDisplay[i];
            const next = currentDisplay[i + 1];
            const currentValue = romanValues[current];
            const nextValue = next ? romanValues[next] : 0;

            if (currentValue < nextValue) {
                const pair = current + next;
                if (!validSubtractive.includes(pair)) {
                    return true;
                }
                const pairValue = nextValue - currentValue;
                if (pairValue > maxValueSeen) {
                    return true;
                }
                maxValueSeen = pairValue;
                i++;
            } else {
                if (currentValue > maxValueSeen) {
                    return true;
                }
                maxValueSeen = currentValue;
            }
        }
        return false;
    }

    invalidSubtractive(currentDisplay: string): boolean {
        const invalidPatterns = /VIV|IVI|XLX|LXL|CDC|DCD|CMC|XCX|IXI/;
        return invalidPatterns.test(currentDisplay);
    }

    isValid(currentDisplay: string): boolean {
        return !this.moreThan3Repeat(currentDisplay) && 
               !this.invalidRepeats(currentDisplay) &&
               !this.invalidOrdering(currentDisplay) &&
               !this.invalidSubtractive(currentDisplay)
    }
}

export default RomanNumeralValidation;