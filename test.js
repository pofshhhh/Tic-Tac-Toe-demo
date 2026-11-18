// Exhaustive check: try every possible human move sequence; the AI must never lose.
const assert = require('assert');
const { winner, bestMove } = require('./game.js');

let games = 0;
function play(b, turn, ai) {
  const w = winner(b);
  if (w) { assert.notStrictEqual(w, ai === 'X' ? 'O' : 'X', 'AI lost: ' + b.map(c => c || '.').join('')); games++; return; }
  const next = turn === 'X' ? 'O' : 'X';
  if (turn === ai) { const m = bestMove(b, ai); b[m] = ai; play(b, next, ai); b[m] = null; return; }
  for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = turn; play(b, next, ai); b[i] = null; }
}

play(Array(9).fill(null), 'X', 'O'); // human first
play(Array(9).fill(null), 'X', 'X'); // AI first
console.log(`OK: AI never lost across ${games} complete games`);
