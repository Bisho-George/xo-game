# XO Game

A simple tic-tac-toe game I made with plain HTML, CSS and JavaScript. No frameworks, no build step, just open it and play.

**Play it here:** https://bisho-george.github.io/xo-game/

![Screenshot of the game](screenshots/game.png)

## Running it locally

Clone the repo and open `index.html` in your browser. That's it.

```
git clone https://github.com/Bisho-George/xo-game.git
cd xo-game
```

## How to play

Two players take turns on the same screen. X always goes first. Get three in a row (across, down or diagonal) and you win the round. If the board fills up with no winner, it's a draw.

- **New Round** clears the board but keeps the scores
- **Reset Scores** sets everything back to zero

The scoreboard at the top keeps track of wins for X, wins for O, and draws.

## Files

- `index.html` - the page and the board
- `style.css` - the styling, works on phones too
- `script.js` - the game logic and win checking
