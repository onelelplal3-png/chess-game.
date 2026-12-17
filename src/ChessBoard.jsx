
import React, { useState } from "react";
import { Chess } from "chess.js";

const pieces = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟︎" }
};

export default function ChessBoard() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState([]);

  function clickSquare(square) {
    if (selected) {
      try {
        const move = game.move({
          from: selected,
          to: square,
          promotion: "q"
        });

        if (move) {
          setGame(new Chess(game.fen()));
          setSelected(null);
          setMoves([]);
          return;
        }
      } catch {}
    }

    const piece = game.get(square);

    if (piece && piece.color === game.turn()) {
      setSelected(square);
      setMoves(
        game.moves({ square, verbose: true }).map(m => m.to)
      );
    } else {
      setSelected(null);
      setMoves([]);
    }
  }

  return (
    <div className="chess-game">
      <div className="chess-info">
        <h2>♟ Онлайн-партия</h2>
        <p>
          {game.isGameOver()
            ? "Партия завершена"
            : game.turn() === "w"
              ? "Ход белых"
              : "Ход чёрных"}
        </p>
      </div>

      <div className="board">
        {Array.from({ length: 64 }, (_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const square =
            "abcdefgh"[col] + (8 - row);
          const piece = game.get(square);
          const isLight = (row + col) % 2 === 0;
          const isSelected = selected === square;
          const isMove = moves.includes(square);

          return (
            <button
              key={square}
              className={[
                "square",
                isLight ? "light" : "dark",
                isSelected ? "selected" : "",
                isMove ? "possible" : ""
              ].join(" ")}
              onClick={() => clickSquare(square)}
            >
              {piece && (
                <span className={
                  piece.color === "w" ? "white-piece" : "black-piece"
                }>
                  {pieces[piece.color][piece.type]}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        className="restart-btn"
        onClick={() => {
          setGame(new Chess());
          setSelected(null);
          setMoves([]);
        }}
      >
        Начать заново
      </button>
    </div>
  );
}
