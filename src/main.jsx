
import React, { useState } from "react";
import ChessBoard from "./ChessBoard";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">
      <header className="header">
        <div className="logo" onClick={() => setPage("home")}>
          ♟ CHESS
        </div>
        <button className="profile-btn" onClick={() => setPage("profile")}>
          Профиль
        </button>
      </header>

      <main className="main">
        {page === "home" && (
          <>
            <section className="hero">
              <h1>Твоя шахматная арена</h1>
              <p>Играй. Развивайся. Побеждай.</p>
              <button className="play-btn" onClick={() => setPage("play")}>
                Играть
              </button>
            </section>

            <section className="menu">
              <button onClick={() => setPage("play")}>♟ Играть онлайн</button>
              <button onClick={() => setPage("training")}>♞ Тренировка</button>
              <button onClick={() => setPage("profile")}>👤 Профиль</button>
              <button onClick={() => setPage("settings")}>⚙ Настройки</button>
            </section>
          </>
        )}

        {page === "play" && (
          <section className="game-page">
            <ChessBoard />
            <button className="back-btn" onClick={() => setPage("home")}>
              ← Назад
            </button>
          </section>
        )}

        {page === "training" && (
          <section className="subpage">
            <h1>Тренировка</h1>
            <p>Скоро здесь появятся шахматные задачи!</p>
            <button onClick={() => setPage("home")}>← Назад</button>
          </section>
        )}

        {page === "profile" && (
          <section className="subpage">
            <h1>Профиль игрока</h1>
            <p>Твоя статистика и рейтинги появятся здесь.</p>
            <button onClick={() => setPage("home")}>← Назад</button>
          </section>
        )}

        {page === "settings" && (
          <section className="subpage">
            <h1>Настройки</h1>
            <p>Настройки игры скоро появятся.</p>
            <button onClick={() => setPage("home")}>← Назад</button>
          </section>
        )}
      </main>

      <footer>CHESS © 2026</footer>
    </div>
  );
}
