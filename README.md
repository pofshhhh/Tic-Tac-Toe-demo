# Tic Tac Toe demo

Tic-tac-toe in the browser with three difficulty levels:

| Level | AI behaviour | Player win rate (strong player) |
|---|---|---|
| Easy | plays random cells | ~90% (9 in 10) |
| Medium | perfect, but 14% of moves are random | ~25% (1 in 4) |
| Impossible | full minimax, never blunders | 0%: best you can do is draw |

- Play: open `index.html` in a browser.
- Verify: `node test.js` plays every possible human move sequence on Impossible and asserts the AI never loses, then simulates 20,000 games each on Easy and Medium against a perfect player and checks the win rates.
