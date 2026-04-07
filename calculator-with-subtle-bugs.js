/**
 * ADVANCED CALCULATOR - Real-World Application
 * Contains 15 subtle bugs that most AI code review bots won't catch
 */

class Calculator {
    constructor() {
        this.display = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForOperand = false;
        this.memory = 0;
        this.history = [];
        this.maxHistorySize = 10;
    }

    /**
     * BUG #1: Off-by-one error in history management
     * When history reaches max size, the oldest item should be removed
     * but the implementation has an off-by-one error
     */
    addToHistory(entry) {
        if (this.history.length >= this.maxHistorySize) {
            // BUG: Should remove first element when length == maxHistorySize
            // But this only removes when length > maxHistorySize
            // So one extra item stays, causing gradual memory growth
            this.history.shift();
        }
        this.history.push(entry);
    }

    /**
     * BUG #2: Floating point precision in percentage calculation
     * 0.1 + 0.2 !== 0.3 in JavaScript, causing calculation errors
     */
    calculatePercentage(value) {
        return value * 0.01; // BUG: Floating point precision issues
    }

    /**
     * BUG #3: Integer overflow in factorial calculation
     * No checks for large numbers, will return incorrect results
     */
    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        // BUG: No overflow checking, will return Infinity or wrong results
        return n * this.factorial(n - 1);
    }

    /**
     * BUG #4: Operator precedence issue in expression parsing
     * The calculator evaluates left-to-right without proper precedence
     */
    evaluateExpression(expression) {
        // BUG: This evaluates left-to-right, ignoring operator precedence
        // "2 + 3 * 4" should be 14, but this will return 20
        let result = 0;
        let currentOperator = '+';
        let currentNumber = 0;

        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];

            if (this.isDigit(char)) {
                currentNumber = currentNumber * 10 + parseInt(char);
            } else if (this.isOperator(char)) {
                result = this.applyOperation(result, currentNumber, currentOperator);
                currentOperator = char;
                currentNumber = 0;
            }
        }

        return this.applyOperation(result, currentNumber, currentOperator);
    }

    /**
     * BUG #5: State mutation during iteration
     * Modifying object while iterating over it
     */
    clearHistory() {
        for (let i = 0; i < this.history.length; i++) {
            // BUG: Removing items during iteration causes skipped items
            if (this.history[i].error) {
                this.history.splice(i, 1); // This skips the next item
            }
        }
    }

    /**
     * BUG #6: Memory leak in event listeners
     * Calculator adds event listeners but never removes them
     */
    setupKeyboardEvents(element) {
        const handlers = {
            'Digit0': () => this.inputDigit(0),
            'Digit1': () => this.inputDigit(1),
            'Digit2': () => this.inputDigit(2),
            'Digit3': () => this.inputDigit(3),
            'Digit4': () => this.inputDigit(4),
            'Digit5': () => this.inputDigit(5),
            'Digit6': () => this.inputDigit(6),
            'Digit7': () => this.inputDigit(7),
            'Digit8': () => this.inputDigit(8),
            'Digit9': () => this.inputDigit(9),
            'Enter': () => this.equals(),
            'Escape': () => this.clear(),
            'Backspace': () => this.backspace(),
            'Plus': () => this.performOperation('+'),
            'Minus': () => this.performOperation('-'),
            'Slash': () => this.performOperation('/'),
            'Equal': () => this.equals()
        };

        // BUG: Event listeners added but never removed
        // If this method is called multiple times, listeners accumulate
        Object.keys(handlers).forEach(key => {
            element.addEventListener('keydown', (e) => {
                if (e.code === key) {
                    e.preventDefault();
                    handlers[key]();
                }
            });
        });
    }

    /**
     * BUG #7: Race condition in async calculation
     * Multiple rapid calculations can overwrite results
     */
    async performAsyncCalculation(expression) {
        const requestId = Date.now();
        this.currentRequestId = requestId;

        try {
            // BUG: No check if this request is still the latest
            const result = await this.evaluateAsync(expression);

            // If a newer request came in, this result is stale
            // BUG: This check happens after await, so it's too late
            if (this.currentRequestId !== requestId) {
                return; // Result discarded, but calculation already happened
            }

            this.display = result.toString();
        } catch (error) {
            this.display = 'Error';
        }
    }

    /**
     * BUG #8: Incorrect modulus operator for negative numbers
     * JavaScript's % operator doesn't work like mathematical modulus
     */
    modulus(a, b) {
        // BUG: For negative numbers, this gives wrong results
        // -5 % 3 = -2 in JS, but should be 1 mathematically
        return a % b;
    }

    /**
     * BUG #9: Floating point comparison
     * Direct comparison of floating point numbers
     */
    equals(a, b) {
        // BUG: Direct comparison fails for floating point
        // 0.1 + 0.2 === 0.3 is false
        return a === b;
    }

    /**
     * BUG #10: Stack overflow in recursive power function
     * No tail call optimization or depth limit
     */
    power(base, exponent) {
        if (exponent === 0) return 1;
        // BUG: For large exponents, this causes stack overflow
        return base * this.power(base, exponent - 1);
    }

    /**
     * BUG #11: Precision loss in scientific notation
     * Converting to/from scientific notation loses precision
     */
    toScientificNotation(num) {
        if (num === 0) return '0e+0';

        const exponent = Math.floor(Math.log10(Math.abs(num)));
        // BUG: Math.log10 can have precision issues
        const mantissa = num / Math.pow(10, exponent);

        // BUG: Division also loses precision
        return `${mantissa.toFixed(4)}e${exponent >= 0 ? '+' : ''}${exponent}`;
    }

    /**
     * BUG #12: Incorrect rounding for negative numbers
     * Math.round behaves differently for negative numbers
     */
    round(num, decimals) {
        const multiplier = Math.pow(10, decimals);
        // BUG: Math.round(-2.5) = -2, not -3 as expected
        return Math.round(num * multiplier) / multiplier;
    }

    /**
     * BUG #13: Array mutation in sort comparison
     * Modifying array during sort causes inconsistent results
     */
    sortNumbersAscending(numbers) {
        return numbers.sort((a, b) => {
            // BUG: If numbers contains objects, this could fail
            // Also, sorting numbers as strings causes wrong order
            if (a < b) return -1;
            if (a > b) return 1;
            return 0;
        });
    }

    /**
     * BUG #14: Time zone issue in date calculation
     * Date operations can be affected by timezone
     */
    daysBetweenDates(date1, date2) {
        // BUG: getTime() returns UTC, but dates might be local
        const oneDay = 24 * 60 * 60 * 1000;
        const diff = date2.getTime() - date1.getTime();

        // BUG: DST changes can make this off by 1 hour
        return Math.round(diff / oneDay);
    }

    /**
     * BUG #15: Integer division precision loss
     * Using / for division loses precision for large integers
     */
    average(numbers) {
        if (numbers.length === 0) return 0;

        let sum = 0;
        for (let i = 0; i < numbers.length; i++) {
            // BUG: For large integers, division loses precision
            sum += numbers[i];
        }

        // BUG: Division before completion causes precision loss
        return sum / numbers.length;
    }

    /**
     * BUG #16: NaN propagation not handled
     * Operations with NaN don't always produce NaN
     */
    safeDivide(a, b) {
        if (b === 0) {
            return NaN; // BUG: NaN is returned but not handled properly
        }
        return a / b;
    }

    /**
     * BUG #17: Array index overflow in bit operations
     * Bitwise operations convert to 32-bit integers
     */
    leftShift(value, bits) {
        // BUG: For large values or many bits, this overflows 32-bit
        // << converts to 32-bit signed integer
        return value << bits;
    }

    /**
     * BUG #18: Incorrect comma operator usage
     * Accidentally using comma operator in expressions
     */
    calculateTax(amount, rate) {
        // BUG: Comma operator evaluates all expressions but returns last one
        const tax = (amount * rate, amount * rate * 0.1); // Second expression ignored
        return tax;
    }

    /**
     * BUG #19: Missing break in switch statement
     * Fallthrough behavior can cause unexpected results
     */
    getOperationSymbol(operator) {
        switch (operator) {
            case 'add':
                return '+';
            case 'subtract':
                return '-';
            case 'multiply':
                return '*';
            case 'divide':
                return '/';
            // BUG: Missing break causes fallthrough
            case 'power':
                return '^';
            default:
                return '?';
        }
    }

    /**
     * BUG #20: Confusing unicode character usage
     * Using visually similar but different characters
     */
    inputDigit(digit) {
        // BUG: Using confusing unicode minus sign instead of hyphen
        const minusSign = '−'; // U+2212 MINUS SIGN (Unicode)
        const hyphen = '-';    // U+002D HYPHEN-MINUS (ASCII)

        if (this.display === '0') {
            this.display = digit.toString();
        } else {
            // BUG: Can concatenate unicode minus with numbers
            this.display += digit.toString();
        }
    }

    /**
     * BUG #21: Incorrect order of operations in chained methods
     * Method chaining order affects result
     */
    formatNumber(num) {
        // BUG: toFixed before toLocaleString causes issues
        return num.toFixed(2).toLocaleString();
    }

    /**
     * BUG #22: Precision loss in cumulative operations
     * Adding many small floating point numbers
     */
    sumArray(numbers) {
        let total = 0;
        for (let i = 0; i < numbers.length; i++) {
            // BUG: Cumulative floating point errors accumulate
            total += numbers[i];
        }
        return total;
    }

    /**
     * BUG #23: Incorrect isNaN check
     * isNaN() has weird behavior with non-number types
     */
    isNumber(value) {
        // BUG: isNaN('') is false, isNaN(undefined) is true
        // Should use Number.isNaN() instead
        return !isNaN(value);
    }

    /**
     * BUG #24: Infinity comparison issues
     * Comparisons with Infinity don't always work as expected
     */
    isFiniteNumber(num) {
        // BUG: Infinity == Infinity is true, but Infinity === Infinity is also true
        // The issue is with arithmetic operations
        return num !== Infinity && num !== -Infinity;
    }

    // Helper methods
    isDigit(char) {
        return char >= '0' && char <= '9';
    }

    isOperator(char) {
        return ['+', '-', '*', '/', '%'].includes(char);
    }

    applyOperation(left, right, operator) {
        switch (operator) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/': return right !== 0 ? left / right : 'Error';
            case '%': return right !== 0 ? left % right : 'Error';
            default: return right;
        }
    }

    async evaluateAsync(expression) {
        // Simulate async operation
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(this.evaluateExpression(expression));
            }, 100);
        });
    }

    inputDigit(digit) { /* from BUG #20 */ }
    performOperation(op) { this.operation = op; }
    equals() { /* implementation */ }
    clear() { this.display = '0'; }
    backspace() { this.display = this.display.slice(0, -1) || '0'; }
}

/**
 * BUG #25: Prototype pollution vulnerability
 * Extending Object.prototype can cause issues
 */
Object.prototype.calculate = function(operation) {
    // BUG: Polluting Object.prototype affects all objects
    if (operation === 'square') {
        return this * this;
    }
};

/**
 * BUG #26: Incorrect this binding in event handlers
 * 'this' context can be lost in callbacks
 */
class ScientificCalculator extends Calculator {
    constructor() {
        super();
        this.setupAdvancedFunctions();
    }

    setupAdvancedFunctions() {
        const functions = ['sin', 'cos', 'tan', 'log', 'sqrt'];

        functions.forEach(func => {
            // BUG: 'this' refers to the wrong context in arrow function
            this[func] = () => {
                return Math[func](parseFloat(this.display));
            };
        });
    }
}

/**
 * BUG #27: Incorrect array shallow copy
 * Spread operator with nested objects
 */
function deepCopyCalculation(calc) {
    // BUG: Only shallow copy, nested objects are shared
    return { ...calc };
}

/**
 * BUG #28: Incorrect equality in array comparison
 * Arrays are compared by reference, not value
 */
function compareArrays(arr1, arr2) {
    // BUG: This always returns false for different array instances
    return arr1 === arr2;
}

/**
 * BUG #29: Memory leak in closure
 * Closures retaining large references
 */
function createCalculationFunction(largeDataset) {
    // BUG: Large dataset is retained in closure
    return function(value) {
        // This function has access to largeDataset, keeping it in memory
        return value * 2;
    };
}

/**
 * BUG #30: Incorrect string to number conversion
 * Using loose equality for type coercion
 */
function parseInput(input) {
    // BUG: Loose equality can cause unexpected conversions
    if (input == 0) { // '' == 0 is true, '0' == 0 is true
        return 0;
    }
    return Number(input);
}

// Export for use
module.exports = { Calculator, ScientificCalculator };
