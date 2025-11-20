// Game State
let currentPlayer = 'X';
let gameBoard = Array(25).fill(null);
let gameActive = true;
let scores = {
    X: 0,
    O: 0
};

// DOM Elements
const gameBoardElement = document.getElementById('gameBoard');
const gameStatusElement = document.getElementById('gameStatus');
const restartBtn = document.getElementById('restartBtn');
const currentPlayerElement = document.querySelector('.current-player');
const scoreXElement = document.getElementById('scoreX');
const scoreOElement = document.getElementById('scoreO');

// Initialize the game board
function initializeBoard() {
    gameBoardElement.innerHTML = '';

    for (let i = 0; i < 25; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        gameBoardElement.appendChild(cell);
    }
}

// Handle cell click
function handleCellClick(event) {
    const cell = event.target;
    const index = parseInt(cell.dataset.index);

    if (gameBoard[index] !== null || !gameActive) {
        return;
    }

    // Place the mark
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('taken', currentPlayer.toLowerCase());

    // Check for winner
    if (checkWinner()) {
        gameActive = false;
        highlightWinningCells();
        gameStatusElement.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameStatusElement.classList.add('winner');
        scores[currentPlayer]++;
        updateScores();
        return;
    }

    // Check for draw
    if (gameBoard.every(cell => cell !== null)) {
        gameActive = false;
        gameStatusElement.textContent = "🤝 It's a Draw!";
        gameStatusElement.classList.add('draw');
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateCurrentPlayer();
}

// Update current player display
function updateCurrentPlayer() {
    currentPlayerElement.textContent = `Player ${currentPlayer}`;
}

// Update scores display
function updateScores() {
    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
}

// Check for winner
function checkWinner() {
    const winPatterns = getWinPatterns();

    for (let pattern of winPatterns) {
        const values = pattern.map(index => gameBoard[index]);

        if (values.every(val => val === currentPlayer)) {
            return pattern;
        }
    }

    return null;
}

// Get all possible winning patterns for 5x5 board
function getWinPatterns() {
    const patterns = [];

    // Horizontal lines
    for (let row = 0; row < 5; row++) {
        patterns.push([
            row * 5,
            row * 5 + 1,
            row * 5 + 2,
            row * 5 + 3,
            row * 5 + 4
        ]);
    }

    // Vertical lines
    for (let col = 0; col < 5; col++) {
        patterns.push([
            col,
            col + 5,
            col + 10,
            col + 15,
            col + 20
        ]);
    }

    // Diagonal (top-left to bottom-right)
    patterns.push([0, 6, 12, 18, 24]);

    // Diagonal (top-right to bottom-left)
    patterns.push([4, 8, 12, 16, 20]);

    return patterns;
}

// Highlight winning cells
function highlightWinningCells() {
    const winningPattern = checkWinner();

    if (winningPattern) {
        const cells = document.querySelectorAll('.cell');
        winningPattern.forEach(index => {
            cells[index].classList.add('winning');
        });
    }
}

// Restart game
function restartGame() {
    currentPlayer = 'X';
    gameBoard = Array(25).fill(null);
    gameActive = true;
    gameStatusElement.textContent = '';
    gameStatusElement.classList.remove('winner', 'draw');
    updateCurrentPlayer();
    initializeBoard();
}

// Event Listeners
restartBtn.addEventListener('click', restartGame);

// Initialize the game on load
initializeBoard();
updateCurrentPlayer();
updateScores();
