
const assert = require("assert");
const { isPrime, nthPrime } = require("../../solutions/javascript/practice<n>");

// isPrime test cases
assert.strictEqual(isPrime(1), false);
assert.strictEqual(isPrime(2), true);
assert.strictEqual(isPrime(3), true);
assert.strictEqual(isPrime(10), false);
assert.strictEqual(isPrime(13), true);
assert.strictEqual(isPrime(25), false);

// nthPrime test cases
assert.strictEqual(nthPrime(1), 2);
assert.strictEqual(nthPrime(2), 3);
assert.strictEqual(nthPrime(6), 13);
assert.strictEqual(nthPrime(10), 29);
assert.strictEqual(nthPrime(100), 541);
assert.strictEqual(nthPrime(10001), 104743);
assert.strictEqual(nthPrime(0), null);
assert.strictEqual(nthPrime(-5), null);
