
// Problem: 10,001st Prime
// Source: https://projecteuler.net/problem=7
// Difficulty: Easy
// Topic: Math, Number Theory
// Note: Finds the nth prime number using trial division up to the square root.

/**
 * Checks whether a number is prime.
 * @param {number} n
 * @returns {boolean}
 */
function isPrime(n) {
  if (n < 2) {
    return false;
  }

  if (n === 2) {
    return true;
  }

  if (n % 2 === 0) {
    return false;
  }

  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

/**
 * Returns the nth prime number (1-indexed).
 * @param {number} n
 * @returns {number|null}
 */
function nthPrime(n) {
  if (n <= 0) {
    return null;
  }

  if (n === 1) {
    return 2;
  }

  let count = 1;
  let num = 3;

  while (count < n) {
    if (isPrime(num)) {
      count++;
    }
    num += 2;
  }

  return num - 2;
}

module.exports = { isPrime, nthPrime };
