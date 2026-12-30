import { useState } from "react";
import "./App.css";

// 1. Меняй только эти строки и списки
const FORM_URL = "PASTE_YOUR_FORM_LINK_HERE";
const NEXT_GAME = "Date and room: coming soon";

const teams = [
  { name: "[Team 9-1]", grade: 9, points: 0 },
  { name: "[Team 9-2]", grade: 9, points: 0 },
  { name: "[Team 9-3]", grade: 9, points: 0 },
  { name: "[Team 9-4]", grade: 9, points: 0 },
  { name: "[Team 9-5]", grade: 9, points: 0 },
  { name: "[Team 9-6]", grade: 9, points: 0 },
  { name: "[Team 9-7]", grade: 9, points: 0 },
  { name: "[Team 9-8]", grade: 9, points: 0 },
  { name: "[Team 9-9]", grade: 9, points: 0 },
  { name: "[Team 9-10]", grade: 9, points: 0 },

  { name: "[Team 10-1]", grade: 10, points: 0 },
  { name: "[Team 10-2]", grade: 10, points: 0 },
  { name: "[Team 10-3]", grade: 10, points: 0 },
  { name: "[Team 10-4]", grade: 10, points: 0 },
  { name: "[Team 10-5]", grade: 10, points: 0 },
  { name: "[Team 10-6]", grade: 10, points: 0 },
  { name: "[Team 10-7]", grade: 10, points: 0 },
  { name: "[Team 10-8]", grade: 10, points: 0 },
  { name: "[Team 10-9]", grade: 10, points: 0 },
  { name: "[Team 10-10]", grade: 10, points: 0 },

  { name: "[Team 11-1]", grade: 11, points: 0 },
  { name: "[Team 11-2]", grade: 11, points: 0 },
  { name: "[Team 11-3]", grade: 11, points: 0 },
  { name: "[Team 11-4]", grade: 11, points: 0 },
  { name: "[Team 11-5]", grade: 11, points: 0 },
  { name: "[Team 11-6]", grade: 11, points: 0 },
  { name: "[Team 11-7]", grade: 11, points: 0 },
  { name: "[Team 11-8]", grade: 11, points: 0 },
  { name: "[Team 11-9]", grade: 11, points: 0 },
  { name: "[Team 11-10]", grade: 11, points: 0 },
];

const games = [
  { title: "Round 1", date: "[date]", winner: "[team]" },
  { title: "Round 2", date: "[date]", winner: "[team]" },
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
