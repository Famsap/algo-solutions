const assert = require("assert");
const { solveNQueens } = require("../../solutions/javascript/practice<number>");

assert.strictEqual(solveNQueens(1).length, 1);
assert.strictEqual(solveNQueens(2).length, 0);
assert.strictEqual(solveNQueens(3).length, 0);
assert.strictEqual(solveNQueens(4).length, 2);
assert.strictEqual(solveNQueens(5).length, 10);