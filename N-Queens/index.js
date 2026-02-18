// 1. Place one queen in the grid, record the placement
// 2. Go the the next column, place the next queen.
// 3. Check if valid configuration. If yes, then keeping doing step 1-2 till you reach a point where all queens are placed
// If not, backtrack as this branch is invalid and there's no use in further calculations

const isValid = (board, n, row, col) => {
    // Check if the queen is already placed in the same row
    for (let j = 0; j < n; j++) {
        if (board[row][j] === 'Q') return false;
    }

    // Check if the queen is already placed in the same column
    for (let i = 0; i < n; i++) {
        if (board[i][col] === 'Q') return false;
    }

    // Top-left to bottom-right diagonal, but only check items till current column
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] === 'Q') return false;
    }

    // Top-right to bottom-left diagonal, but only check items till current column
    //   for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
    //     if (board[i][j] === 'Q') return false;
    //   }
    for (let i = row + 1, j = col - 1; i < n && j >= 0; i++, j--) {
        if (board[i][j] === 'Q') return false;
    }

    return true;
};

const nQueen = (n) => {
    const results = [];
    const nQueenHelper = (n, col, board) => {
        // Base case
        if (col === n) {
            const copy = board.map((row) => [...row]);
            results.push(copy);
            return;
        }

        // Try placing queen in each row of current column
        for (let row = 0; row < n; row++) {
            if (isValid(board, n, row, col)) {
                board[row][col] = 'Q';
                nQueenHelper(n, col + 1, board);
                board[row][col] = '.';
            }
        }
    };

    const startingBoard = new Array(n)
        .fill('.')
        .map(() => new Array(n).fill('.'));

    nQueenHelper(n, 0, startingBoard);
    return results;
};

const result = nQueen(4);

result.forEach((board, idx) => {
    const res = board.map(row => row.join(' '))
        .join('\n')

    console.log(`\nArrangement ${idx + 1}:\n`)
    console.log(res)
});


