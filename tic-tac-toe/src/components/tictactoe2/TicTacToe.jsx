import "./tictactoe.css";
import { useState } from "react";
import Board from "./Board";
import getWinner from "./getWinner";

export default function TicTacToe({ size = 3 }) {
  const [board, setBoard] = useState(
    Array.from({ length: size }, () => Array.from({ length: size }).fill(null)),
  );
  const [turnX, setTurnX] = useState(true);
  const winner = getWinner(board, size);

  function handleTurns(rowIdx, colIdx) {
    if (board[rowIdx][colIdx] || winner) return;

    setBoard((board) =>
      board.map((row, ridx) =>
        ridx === rowIdx
          ? row.map((cell, cellIdx) =>
              cellIdx === colIdx ? (turnX ? "x" : "o") : cell,
            )
          : row,
      ),
    );

    setTurnX((prevState) => !prevState);
  }

  function handleReset() {
    setBoard(
      Array.from({ length: size }, () =>
        Array.from({ length: size }).fill(null),
      ),
    );
  }

  const status = winner ? `${winner}' wins` : turnX ? "X's turn" : "O's turn";

  return (
    <div className="container">
      <Board size={size} board={board} onTurn={handleTurns} />

      <p>status: {status} </p>
      <button
        onClick={handleReset}
        style={{
          cursor: "pointer",
          background: "dodgerblue",
          color: "white",
          border: "none",
          padding: "10px 20px",
          fontSize: "1.25rem",
          borderRadius: "8px",
        }}
      >
        reset
      </button>
    </div>
  );
}
