import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SimShell from "../components/SimShell";
import { clearScores, getScores } from "../utils/leaderboard";

export default function Leaderboard() {
  const navigate = useNavigate();
  const [scores, setScores] = useState(() => getScores());

  function handleClear() {
    clearScores();
    setScores([]);
  }

  const topScore = scores.length > 0 ? scores[0].score : 0;

  return (
    <SimShell badge="SOC RANKINGS" stepLabel={`${scores.length} Recorded Runs`} progressPct={100} score={topScore}>
      <div className="cs-card">
        <div className="cs-topbar" style={{ marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, color: "#38bdf8" }}>CyberShield Leaderboard</h2>
          <div className="cs-actions" style={{ marginTop: 0 }}>
            <button type="button" className="cs-btn cs-btn--ghost" onClick={() => navigate("/home")}>
              Back to Home
            </button>
            <button type="button" className="cs-btn cs-btn--primary" onClick={() => navigate("/difficulty")}>
              Back to Difficulty
            </button>
          </div>
        </div>

        {scores.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>
            No scores recorded yet. Complete a Phishing, Password, Malware, Security Alert, or Network simulation to appear here.
          </p>
        ) : (
          <>
            <div style={{ display: "grid", gap: "0.65rem" }}>
              {scores.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="cs-code"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    flexWrap: "wrap",
                    color: "#e2e8f0",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      #{idx + 1} · {entry.mode}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>
                      {entry.details} · {entry.playedAt}
                    </div>
                  </div>
                  <strong style={{ color: "#4ade80", fontSize: "1rem" }}>{entry.score} XP</strong>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="cs-btn cs-btn--ghost"
              style={{ marginTop: "1.1rem", color: "#f87171", borderColor: "rgba(239, 68, 68, 0.45)" }}
              onClick={handleClear}
            >
              Clear Leaderboard
            </button>
          </>
        )}
      </div>
    </SimShell>
  );
}