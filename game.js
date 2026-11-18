// Board: array of 9 cells, each 'X', 'O' or null.
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function winner(b) {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? 'draw' : null;
}

// Full minimax: score from AI's view, prefers faster wins and slower losses.
function minimax(b, turn, ai, depth) {
  const w = winner(b);
  if (w === ai) return 10 - depth;
  if (w === 'draw') return 0;
  if (w) return depth - 10;
  const next = turn === 'X' ? 'O' : 'X';
  let best = turn === ai ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = turn;
    const s = minimax(b, next, ai, depth + 1);
    b[i] = null;
    best = turn === ai ? Math.max(best, s) : Math.min(best, s);
  }
  return best;
}

function bestMove(b, ai) {
  const human = ai === 'X' ? 'O' : 'X';
  let best = -Infinity, move = -1;
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = ai;
    const s = minimax(b, human, ai, 1);
    b[i] = null;
    if (s > best) { best = s; move = i; }
  }
  return move;
}

if (typeof module !== 'undefined') module.exports = { winner, bestMove };
