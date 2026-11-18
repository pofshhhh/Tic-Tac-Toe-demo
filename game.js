// Board: array of 9 cells, each 'X', 'O' or null.
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function winner(b) {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? 'draw' : null;
}

// Full minimax, memoized. Score from AI's view; each ply decays it toward 0,
// so faster wins and slower losses score higher.
const memo = new Map();
const decay = s => s > 0 ? s - 1 : s < 0 ? s + 1 : 0;
function minimax(b, turn, ai) {
  const key = b.map(c => c || '.').join('') + turn + ai;
  if (memo.has(key)) return memo.get(key);
  const w = winner(b);
  let best;
  if (w) best = w === 'draw' ? 0 : w === ai ? 10 : -10;
  else {
    const next = turn === 'X' ? 'O' : 'X';
    best = turn === ai ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = turn;
      const s = decay(minimax(b, next, ai));
      b[i] = null;
      best = turn === ai ? Math.max(best, s) : Math.min(best, s);
    }
  }
  memo.set(key, best);
  return best;
}

function bestMove(b, ai) {
  const human = ai === 'X' ? 'O' : 'X';
  let best = -Infinity, move = -1;
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = ai;
    const s = minimax(b, human, ai);
    b[i] = null;
    if (s > best) { best = s; move = i; }
  }
  return move;
}

// Chance per AI move of playing a random cell instead of the best one.
// Tuned with test.js so a strong player wins ~90% on easy, ~25% on medium, 0% on impossible.
const BLUNDER = { easy: 1, medium: 0.14, impossible: 0 };

function aiMove(b, ai, level, rand = Math.random) {
  if (rand() < BLUNDER[level]) {
    const empty = [...Array(9).keys()].filter(i => !b[i]);
    return empty[Math.floor(rand() * empty.length)];
  }
  return bestMove(b, ai);
}

if (typeof module !== 'undefined') module.exports = { winner, bestMove, aiMove, BLUNDER };
