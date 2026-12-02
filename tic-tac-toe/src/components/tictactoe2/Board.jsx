export default function Board({ board, size, onTurn }) {
  return (
    <div
      className="board"
      style={{ gridTemplateColumns: `repeat(${size}, 48px)` }}
    >
      {board.map((row, rowIdx) =>
        row.map((cell, cellIdx) => (
          <div
            className="cell"
            key={`${rowIdx}${cellIdx}`}
            onClick={() => onTurn(rowIdx, cellIdx)}
          >
            {cell}
          </div>
        )),
      )}
    </div>
  );
}

[
  {
    text: "What does HTML stand for?",
    options: [
      { text: "Hyper Text Markup Language", is_correct: true },
      { text: "High Tech Modern Language", is_correct: false },
    ],
  },
];
