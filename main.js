const N = 8;
const moves = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

let board = [];
let cells = [];

function createBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  cells = [];

  for (let i = 0; i < N; i++) {
    board[i] = [];
    cells[i] = [];
    for (let j = 0; j < N; j++) {
      board[i][j] = -1;

      let div = document.createElement("div");
      div.className = "cell " + ((i + j) % 2 === 0 ? "white" : "black");

      boardDiv.appendChild(div);
      cells[i][j] = div;
    }
  }
}

function isValid(x, y) {
  return x >= 0 && y >= 0 && x < N && y < N && board[x][y] === -1;
}

async function solve(x, y, step) {
  board[x][y] = step;
  cells[x][y].textContent = step;

  //await sleep(1);

  if (step === N * N) return true;

  for (let [dx, dy] of moves) {
    let nx = x + dx;
    let ny = y + dy;

    if (isValid(nx, ny)) {
      if (await solve(nx, ny, step + 1)) {
        return true;
      }
    }
  }

  // backtrack
  board[x][y] = -1;
  cells[x][y].textContent = "";
  return false;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function startTour() {
  createBoard();
  solve(0, 0, 1);
}

// init
createBoard();
