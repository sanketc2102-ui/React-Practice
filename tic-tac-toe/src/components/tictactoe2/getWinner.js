function getWinner(board, size) {
  // row
  for (let i = 0; i < size; i++) {
    let symbol = board[i][0];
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
  for (let j = 0; j < size; j++) {
    let symbol = board[0][j];
    let winner = true;

    for (let i = 1; i < size; i++) {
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

  // main diagonal
  let symbol = board[0][0];
  let winner = true;
  for (let i = 0; i < size; i++) {
    let current = board[i][i];

    if (current !== symbol) {
      winner = false;
      break;
    }
  }

  if (winner) {
    return symbol;
  }

  // cross diagonal
  symbol = board[0][size - 1];
  if (symbol) {
    let winner = true;
    for (let i = 0; i < size; i++) {
      if (symbol !== board[i][size - 1 - i]) {
        winner = false;
        break;
      }
    }

    if (winner) {
      return symbol;
    }
  }

  return null;
}

export default getWinner;
