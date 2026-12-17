
import React, { useState, useRef } from "react";
import { Chess } from "chess.js";

const pieces = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟︎" }
};

export default function ChessBoard() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState([]);
  const [soundOn, setSoundOn] = useState(true);
  const [volume, setVolume] = useState(0.35);
  const audioRef = useRef(null);

  function playSound(type) {
    if (!soundOn || volume === 0) return;

    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;

      if (!audioRef.current) audioRef.current = new Audio();
      const ctx = audioRef.current;

      if (ctx.state === "suspended") ctx.resume();

      const sounds = {
        move: [520],
        capture: [380, 240],
        check: [660, 880],
        mate: [523, 659, 784, 1047],
        castle: [440, 620],
        promotion: [440, 660, 880]
      };

      const notes = sounds[type] || sounds.move;

      notes.forEach((frequency, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + index * 0.12;

        osc.type = type === "mate" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(frequency, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(
          volume * 0.22,
          start + 0.025
        );
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          start + (type === "mate" ? 0.42 : 0.16)
        );

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + (type === "mate" ? 0.45 : 0.18));
      });
    } catch (error) {
      console.log("Audio unavailable", error);
    }
  }

  function clickSquare(square) {
    if (selected) {
      try {
        const move = game.move({
          from: selected,
          to: square,
          promotion: "q"
        });

        if (move) {
          const nextGame = new Chess(game.fen());

          if (nextGame.isCheckmate()) {
            playSound("mate");
          } else if (nextGame.isCheck()) {
            playSound("check");
          } else if (move.promotion) {
            playSound("promotion");
          } else if (move.flags.includes("k") || move.flags.includes("q")) {
            playSound("castle");
          } else if (move.captured) {
            playSound("capture");
          } else {
            playSound("move");
          }

          setGame(nextGame);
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
      playSound("move");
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
          {game.isCheckmate()
            ? "Мат! Партия завершена"
            : game.isCheck()
              ? "Шах!"
              : game.isDraw()
                ? "Ничья"
                : game.turn() === "w"
                  ? "Ход белых"
                  : "Ход чёрных"}
        </p>
      </div>

      <div className="board">
        {Array.from({ length: 64 }, (_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const square = "abcdefgh"[col] + (8 - row);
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

      <div className="sound-settings">
        <button onClick={() => setSoundOn(!soundOn)}>
          {soundOn ? "🔊 Звуки включены" : "🔇 Звуки выключены"}
        </button>

        <label>
          Громкость: {Math.round(volume * 100)}%
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
          />
        </label>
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
;
