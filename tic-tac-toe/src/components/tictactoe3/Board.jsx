export default function Board({ board, size, onTurn }) {
  return (
    <div
      className="board"
      style={{ gridTemplateColumns: `repeat(${size}, 48px)` }}
    >
      {board.map((row, rowIdx) =>
        row.map((cell, cellidx) => (
          <div
            className="cell"
            key={`${rowIdx}${cellidx}`}
            onClick={() => onTurn(rowIdx, cellidx)}
          >
            {cell}
          </div>
        )),
      )}
    </div>
  );
}
