const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');

const WINS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

let board = Array(9).fill('');
let current = 'X';
let gameOver = false;
const scores = { X: 0, O: 0, draw: 0 };

function renderScores() {
	document.getElementById('score-x').textContent = scores.X;
	document.getElementById('score-o').textContent = scores.O;
	document.getElementById('score-draw').textContent = scores.draw;
}


function play(i) {
	if (board[i] || gameOver) return;
	board[i] = current;
	cells[i].textContent = current;
	cells[i].classList.add(current.toLowerCase());
	cells[i].disabled = true;

	const line = getWinLine();
	if (line) return endGame(line);
	if (board.every(Boolean)) return endGame(null);

	current = current === 'X' ? 'O' : 'X';
	statusEl.textContent = `Player ${current}'s turn`;
}

function restart() {
	board.fill('');
	current = 'X';
	gameOver = false;
	cells.forEach(c => { c.textContent = ''; c.className = 'cell'; c.disabled = false; });
	statusEl.textContent = "Player X's turn";
}

cells.forEach((c, i) => c.addEventListener('click', () => play(i)));
restartBtn.addEventListener('click', restart);

document.getElementById('reset').addEventListener('click', () => {
	scores.X = scores.O = scores.draw = 0;
	renderScores();
	restart();
});


function getWinLine() {
	return WINS.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
}

function endGame(line) {
	gameOver = true;
	cells.forEach(c => (c.disabled = true));
	if (line) {
		line.forEach(i => cells[i].classList.add('win'));
		scores[board[line[0]]]++;
		statusEl.textContent = `🎉 Player ${board[line[0]]} wins!`;
	} else {
		scores.draw++;
		statusEl.textContent = "🤝 It's a draw!";
	}
	renderScores();
}


function renderScores() {
	document.getElementById('score-x').textContent = scores.X;
	document.getElementById('score-o').textContent = scores.O;
	document.getElementById('score-draw').textContent = scores.draw;
}