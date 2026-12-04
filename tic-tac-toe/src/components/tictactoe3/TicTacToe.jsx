import "./tictactoe.css";
import { useState } from "react";
import Board from "./Board";
import getWinner from "./getWinner";

export default function TicTacToe({ size = 3 }) {
  const [board, setBoard] = useState(() =>
    Array.from({ length: size }, () => Array.from({ length: size }).fill(null)),
  );
  const [turnX, setTurnX] = useState(true);

  const winner = getWinner(board, size);

  function handleTurns(rowIdx, colIdx) {
    if (board[rowIdx][colIdx] || winner) return;

    setBoard((board) =>
      board.map((row, ridx) =>
        ridx === rowIdx
          ? row.map((col, cidx) =>
              cidx === colIdx ? (turnX ? "X" : "O") : col,
            )
          : row,
      ),
    );

    setTurnX((prevS) => !prevS);
  }

  function handleReset() {
    setBoard(
      Array.from({ length: size }, () =>
        Array.from({ length: size }).fill(null),
      ),
    );
  }

  const status = winner ? `${winner} wins` : turnX ? "X's turn" : "O's turn";

  return (
    <div className="container">
      <Board board={board} size={size} onTurn={handleTurns} />
      <p>status: {status}</p>
      <button onClick={handleReset}>reset</button>
    </div>
  );
}
