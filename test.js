const assert = require('assert');
const { winner, bestMove, aiMove } = require('./game.js');

// 1. Impossible: try every possible human move sequence; the AI must never lose.
let games = 0;
function play(b, turn, ai) {
  const w = winner(b);
  if (w) { assert.notStrictEqual(w, ai === 'X' ? 'O' : 'X', 'AI lost: ' + b.map(c => c || '.').join('')); games++; return; }
  const next = turn === 'X' ? 'O' : 'X';
  if (turn === ai) { const m = aiMove(b, ai, 'impossible'); b[m] = ai; play(b, next, ai); b[m] = null; return; }
  for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = turn; play(b, next, ai); b[i] = null; }
}
play(Array(9).fill(null), 'X', 'O'); // human first
play(Array(9).fill(null), 'X', 'X'); // AI first
console.log(`impossible: AI never lost across ${games} complete games`);

// 2. Easy / medium: a perfect player alternating who goes first should hit the target win rate.
function winRate(level, n = 20000) {
  let wins = 0;
  for (let k = 0; k < n; k++) {
    const human = k % 2 ? 'O' : 'X', ai = human === 'X' ? 'O' : 'X';
    const b = Array(9).fill(null);
    for (let t = 'X'; !winner(b); t = t === 'X' ? 'O' : 'X') b[t === ai ? aiMove(b, ai, level) : bestMove(b, human)] = t;
    if (winner(b) === human) wins++;
  }
  return wins / n;
}
for (const [level, target] of [['easy', 0.9], ['medium', 0.25]]) {
  const r = winRate(level);
  console.log(`${level}: player won ${(r * 100).toFixed(1)}% (target ${target * 100}%)`);
  assert(Math.abs(r - target) < 0.03, `${level} win rate off target`);
}
