import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SimShell from "./components/SimShell";
import { saveScore } from "./utils/leaderboard";

const SCENARIOS = [
  {
    id: "alert-1",
    title: "Impossible Travel Login Alert",
    log: "User 'shobana@org.local' signed in from Chennai, IN at 10:02 AM IST and from Frankfurt, DE at 10:09 AM IST.",
    options: [
      { id: "revoke", label: "Revoke active sessions, force password reset & contact user", correct: true },
      { id: "ignore", label: "Close alert — VPNs always do this", correct: false },
      { id: "delete", label: "Delete the user account permanently without checking", correct: false },
    ],
    explanation:
      "Impossible travel warrants session revocation and user verification to stop stolen session cookies.",
  },
  {
    id: "alert-2",
    title: "Repeated Brute-Force SSH Failures",
    log: "412 failed SSH logins in 3 minutes against bastion-01 from IP 203.0.113.45.",
    options: [
      { id: "block", label: "Block source IP, enable rate limiting & enforce key-based SSH", correct: true },
      { id: "share", label: "Restart the server and ignore the logs", correct: false },
      { id: "allow", label: "Whitelist 203.0.113.45 so alerts stop", correct: false },
    ],
    explanation:
      "Blocking the offending IP and enforcing SSH key auth + rate limiting stops automated brute-force attacks.",
  },
];

const TIMER_SECONDS = 30;

export default function SecurityAlertSimulation() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [decision, setDecision] = useState(null);

  const isFinished = index >= SCENARIOS.length;
  const alert = SCENARIOS[index];

  useEffect(() => {
    if (isFinished || decision) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setDecision({ correct: false, message: "Time expired: alert escalated to Tier 2 SOC." });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [index, decision, isFinished]);

  function choose(opt) {
    if (decision) return;
    const xp = opt.correct ? 100 + timeLeft * 2 : 0;
    if (opt.correct) {
      setScore((s) => s + xp);
      setCorrectCount((c) => c + 1);
    }
    setDecision({
      correct: opt.correct,
      message: opt.correct ? `Containment verified (+${xp} XP)` : "Suboptimal response — threat risk remains.",
    });
  }

  function nextAlert() {
    if (index + 1 >= SCENARIOS.length) {
      saveScore({
        mode: "Security Alert Triage",
        score,
        details: `Resolved: ${correctCount}/${SCENARIOS.length}`,
      });
    }
    setDecision(null);
    setTimeLeft(TIMER_SECONDS);
    setIndex((i) => i + 1);
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setCorrectCount(0);
    setTimeLeft(TIMER_SECONDS);
    setDecision(null);
  }

  if (isFinished) {
    return (
      <SimShell badge="LAB COMPLETE" stepLabel="Security Alert Triage" progressPct={100} score={score}>
        <div className="cs-card">
          <h2 style={{ marginTop: 0, color: "#fbbf24" }}>Security Alert Triage Complete</h2>
          <p style={{ fontSize: "1.05rem" }}>
            Final Score: <strong>{score} XP</strong> · Resolved:{" "}
            <strong>
              {correctCount} / {SCENARIOS.length}
            </strong>
          </p>
          <div className="cs-actions">
            <button type="button" className="cs-btn cs-btn--primary" onClick={restart}>
              Run Simulation Again
            </button>
            <button type="button" className="cs-btn cs-btn--ghost" onClick={() => navigate("/difficulty")}>
              Back to Difficulty
            </button>
            <button type="button" className="cs-btn cs-btn--ghost" onClick={() => navigate("/home")}>
              Back to Home
            </button>
            <button
              type="button"
              className="cs-btn cs-btn--primary"
              style={{ background: "#0284c7", color: "#fff" }}
              onClick={() => navigate("/leaderboard")}
            >
              View Leaderboard
            </button>
          </div>
        </div>
      </SimShell>
    );
  }

  return (
    <SimShell
      badge="ALERT TRIAGE"
      stepLabel={`ALERT ${index + 1} / ${SCENARIOS.length}`}
      progressPct={((index + (decision ? 1 : 0)) / SCENARIOS.length) * 100}
      timeLeft={timeLeft}
      score={score}
    >
      <div className="cs-card">
        <h2 style={{ color: "#fbbf24", marginTop: 0 }}>{alert.title}</h2>
        <div className="cs-code" style={{ borderColor: "rgba(245, 158, 11, 0.45)", color: "#fde68a" }}>
          {alert.log}
        </div>

        <div style={{ display: "grid", gap: "0.65rem", marginTop: "1rem" }}>
          {alert.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="cs-btn cs-btn--ghost"
              style={{ textAlign: "left" }}
              disabled={!!decision}
              onClick={() => choose(opt)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {decision && (
          <div className={`cs-feedback ${decision.correct ? "cs-feedback--ok" : "cs-feedback--bad"}`}>
            <strong>{decision.message}</strong>
            <p style={{ margin: "0.45rem 0 0.85rem" }}>{alert.explanation}</p>
            <button type="button" className="cs-btn cs-btn--primary" onClick={nextAlert}>
              {index + 1 < SCENARIOS.length ? "Next Alert →" : "Finish Simulation →"}
            </button>
          </div>
        )}
      </div>
    </SimShell>
  );
}