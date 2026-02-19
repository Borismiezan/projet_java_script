const path = require('path');
const stringUtils = require(path.join('..', 'src', 'string_utils'));
const arrayUtils = require(path.join('..', 'src', 'array_utils'));
const mathUtils = require(path.join('..', 'src', 'math_utils'));

console.log('--- String Utilities ---');
console.log('Reverse "bonjour":', stringUtils.reverseString('bonjour'));
console.log('Count chars "bonjour":', stringUtils.countChars('bonjour'));
console.log('Capitalize words "hello world from node":', stringUtils.capitalizeWords('hello world from node'));

console.log('\n--- Array Utilities ---');
const nums = [3, 7, 2, 9, -1];
console.log('Array:', nums);
console.log('Max:', arrayUtils.maxInArray(nums));
console.log('Min:', arrayUtils.minInArray(nums));
console.log('Sum:', arrayUtils.sumArray(nums));
console.log('Filter (>3):', arrayUtils.filterArray(nums, x => x > 3));

console.log('\n--- Math Utilities ---');
console.log('Factorial(5):', mathUtils.factorial(5));
console.log('isPrime(17):', mathUtils.isPrime(17));
console.log('Fibonacci(10):', mathUtils.fibonacci(10));
