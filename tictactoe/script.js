
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true; 

const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const restartButton = document.getElementById('restart-button');

const winningConditions = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];

const messages = {
    win: (player) => `Player ${player} has won!`,
    draw: 'Game ended in a draw!',
    turn: (player) => `Player ${player}'s Turn`
};

function updateStatus(message) {
    statusDisplay.innerHTML = message;
}

updateStatus(messages.turn(currentPlayer));


function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        isGameActive = false;
        updateStatus(messages.win(currentPlayer));
        return;
    }

    let roundDraw = !board.includes("");
    if (roundDraw) {
        isGameActive = false;
        updateStatus(messages.draw);
        return;
    }

    changePlayer();
}

function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(messages.turn(currentPlayer));
}

function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;

    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    
    if (board[clickedCellIndex] !== "" || !isGameActive) {
        return;
    }

    
    board[clickedCellIndex] = currentPlayer;
    
    clickedCell.innerHTML = currentPlayer;
    clickedCell.classList.add(currentPlayer); 

    handleResultValidation();
}

function handleRestartGame() {
    isGameActive = true;
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];

    updateStatus(messages.turn(currentPlayer));

    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove('X', 'O');
    });
}


cells.forEach(cell => cell.addEventListener('click', handleCellClick));


restartButton.addEventListener('click', handleRestartGame);