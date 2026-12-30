import { useState } from "react";
import "./App.css";

// 1. Меняй только эти строки и списки
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSea1D5HChbm0zDuFto5TBKn-VfHrvopkSNgBDpVgf5zBGxvAw/viewform?usp=publish-editor";
const NEXT_GAME = "Date and room: coming soon";

const teams = [
  { name: "Everest", grade: 9, points: 22 },
  { name: "Odyssey", grade: 9, points: 21 },
  { name: "Pi", grade: 9, points: 21 },
  { name: "Shanghai", grade: 9, points: 20 },
  { name: "Qaraqalpaqs", grade: 9, points: 19 },
  { name: "Ragnaryok", grade: 9, points: 19 },
  { name: "D.O.S.T", grade: 9, points: 17 },
  { name: "Forza", grade: 9, points: 17 },
  { name: "Universe Bounty", grade: 19, points: 16 },
  { name: "Aasgard", grade: 9, points: 15 },

  { name: "Imperial", grade: 10, points: 25 },
  { name: "Montana", grade: 10, points: 25 },
  { name: "Charms", grade: 10, points: 22 },
  { name: "Academics", grade: 10, points: 20 },
  { name: "Limitless", grade: 10, points: 19 },
  { name: "Success Gates", grade: 10, points: 18 },
  { name: "Titanic", grade: 10, points: 17 },
  { name: "Money", grade: 10, points: 17 },
  { name: "AirJordans", grade: 10, points: 16 },
  { name: "Guitarists", grade: 10, points: 16 },

  { name: "Villians", grade: 11, points: 29 },
  { name: "Apple", grade: 11, points: 28 },
  { name: "Guardians", grade: 11, points: 25 },
  { name: "MITtens", grade: 11, points: 22 },
  { name: "Ninja Turtles", grade: 11, points: 21 },
  { name: "Kilometres", grade: 11, points: 20 },
  { name: "Muynaq", grade: 11, points: 20 },
  { name: "Tahyatash", grade: 11, points: 19 },
  { name: "Brawlers", grade: 11, points: 19 },
  { name: "Skittles", grade: 11, points: 18 },
];

const games = [
  { title: "Round 1", date: "12.11.2026", winner: "Everest" },
  { title: "Round 2", date: "29.11.2026", winner: "Imperials" },
  { title: "Round 3", date: "5.12.2026", winner: "Villians" },
];

function App() {
  // 2. Сначала открыт 9 класс
  const [grade, setGrade] = useState(9);

  // 3. Оставляем выбранный класс и ставим лучших наверх
  const shownTeams = teams
    .filter((team) => team.grade === grade)
    .sort((a, b) => b.points - a.points);

  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <img src="/logo.png" alt="Zakovat logo" />
          <strong>Zakovat Pushkin</strong>
        </div>
        <a className="button" href="#signup">
          Join the game
        </a>
      </header>

      <section>
        <h1>Think fast. Answer together.</h1>
        <p>Next game: {NEXT_GAME}</p>
      </section>

      <section className="card">
        <h2>Leaderboard</h2>
        <div className="filters">
          {[9, 10, 11].map((option) => (
            <button
              key={option}
              className={option === grade ? "active" : ""}
              onClick={() => setGrade(option)}
            >
              Grade {option}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>Place</th>
              <th>Team</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {shownTeams.map((team, index) => (
              <tr key={team.name}>
                <td>{index + 1}</td>
                <td>{team.name}</td>
                <td>{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="columns">
        <section>
          <h2>Past games</h2>
          {games.map((game) => (
            <p key={game.title}>
              {game.title}, {game.date}. Winner: {game.winner}
            </p>
          ))}
        </section>

        <section className="card" id="signup">
          <h2>Sign up</h2>
          <p>Fill in the form to join the next game.</p>
          <a
            className="button"
            href={FORM_URL}
            target="_blank"
            rel="noreferrer"
          >
            Sign up your team
          </a>
        </section>
      </div>
    </div>
  );
}

export default App;
