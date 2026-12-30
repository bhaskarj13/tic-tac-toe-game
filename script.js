
console.log("Tic Tac Toe Game Started!");

// Get HTML elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// Game variables
let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Winning combinations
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

// Add click event to all boxes
cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        // Prevent clicking filled boxes
        if (gameBoard[index] !== "" || !gameActive) {
            return;
        }

        // Add X or O
        gameBoard[index] = currentPlayer;
        cell.textContent = currentPlayer;

        // Check game result
        checkWinner();

    });

});

// Check winner
function checkWinner() {

    for (let condition of winningConditions) {

        const [a, b, c] = condition;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[b] === gameBoard[c]
        ) {

            statusText.textContent = "Player " + currentPlayer + " Wins!";

            gameActive = false;

            return;
        }
    }

    // Check draw
    if (!gameBoard.includes("")) {

        statusText.textContent = "It's a Draw!";

        gameActive = false;

        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = "Player " + currentPlayer + "'s Turn";

}

// Restart game
restartButton.addEventListener("click", restartGame);

function restartGame() {

    gameBoard = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach((cell) => {
        cell.textContent = "";
    });

    statusText.textContent = "Player X's Turn";

}

console.log("All click events attached successfully!");
