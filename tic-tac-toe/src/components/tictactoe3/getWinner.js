function getWinner(board, size) {
  // rows

  for (let i = 0; i < size; i++) {
    let symbol = board[i][0]; // o
    let winner = true;

    for (let j = 1; j < size; j++) {
      let current = board[i][j];
      if (current !== symbol) {
        winner = false;
        break;
      }
    }

    if (winner) {
      return symbol;
    }
  }

  // cols

  // main diagonal

  // corss diagonal

  return null;
}

export default getWinner;
