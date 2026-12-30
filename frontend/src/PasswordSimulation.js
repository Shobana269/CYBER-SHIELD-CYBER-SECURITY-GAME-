import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import SimShell from "./components/SimShell";
import { saveScore } from "./utils/leaderboard";

const COMMON_BREACHED = ["123456", "password", "qwerty", "admin123", "welcome"];

const MFA_SCENARIOS = [
  {
    id: "mfa-1",
    title: "MFA Fatigue Attack",
    prompt: "Repeated push prompts arrive at 2:15 AM asking to approve a login from Kyiv.",
    approveMsg: "Compromised: approving hands attackers an active session.",
    denyMsg: "Defended: deny, rotate password, and alert SOC.",
    safeChoice: "deny",
  },
  {
    id: "mfa-2",
    title: "Number Matching Mismatch",
    prompt: "Your authenticator asks you to enter '84', while the login tab shows '19'.",
    approveMsg: "Compromised: AitM proxy relayed the victim's prompt.",
    denyMsg: "Defended: reject the prompt and revoke active sessions.",
    safeChoice: "deny",
  },
];

const TIMER_SECONDS = 30;

function estimateStrength(pw) {
  if (!pw) {
    return { score: 0, label: "Empty", crackTime: "Instant", entropy: 0, tips: [] };
  }
  const lower = pw.toLowerCase();
  const breached = COMMON_BREACHED.some((b) => lower.includes(b));

  let charset = 0;
  if (/[a-z]/.test(pw)) charset += 26;
  if (/[A-Z]/.test(pw)) charset += 26;
  if (/[0-9]/.test(pw)) charset += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) charset += 32;

  const entropy = Math.round(pw.length * Math.log2(Math.max(charset, 1)));
  const tips = [];
  if (pw.length < 12) tips.push("Use 12-16+ characters or a passphrase.");
  if (!/[A-Z]/.test(pw)) tips.push("Add uppercase letters.");
  if (!/[0-9]/.test(pw)) tips.push("Add numbers.");
  if (!/[^a-zA-Z0-9]/.test(pw)) tips.push("Add symbols.");
  if (breached) tips.push("Matches common breach lists.");

  if (breached || entropy < 35) {
    return { score: 20, label: "Critical", crackTime: "< 1 second", entropy, tips };
  }
  if (entropy < 55) {
    return { score: 45, label: "Weak", crackTime: "Minutes - Hours", entropy, tips };
  }
  if (entropy < 75) {
    return { score: 75, label: "Strong", crackTime: "Months - Years", entropy, tips };
  }
  return { score: 100, label: "Hardened", crackTime: "Centuries+", entropy, tips };
}

export default function PasswordSimulation() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123456");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [mfaDecision, setMfaDecision] = useState(null);
  const [defendedCount, setDefendedCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  const analysis = useMemo(() => estimateStrength(password), [password]);
  const scenario = MFA_SCENARIOS[scenarioIdx];

  useEffect(() => {
    if (completed || mfaDecision) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setMfaDecision({
            defended: false,
            text: "Timed out: unanswered MFA prompt auto-blocked.",
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [scenarioIdx, mfaDecision, completed]);

  function handleDecision(choice) {
    if (mfaDecision) return;
    const defended = choice === scenario.safeChoice;
    if (defended) {
      setScore((s) => s + 100 + timeLeft * 2);
      setDefendedCount((c) => c + 1);
      setMfaDecision({ defended: true, text: scenario.denyMsg });
    } else {
      setMfaDecision({ defended: false, text: scenario.approveMsg });
    }
  }

  function nextScenario() {
    if (scenarioIdx + 1 < MFA_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
      setTimeLeft(TIMER_SECONDS);
      setMfaDecision(null);
    } else {
      saveScore({
        mode: "Password & MFA Lab",
        score,
        details: `Defended: ${defendedCount}/${MFA_SCENARIOS.length} · Rating: ${analysis.label}`,
      });
      setCompleted(true);
    }
  }

  function restart() {
    setPassword("123456");
    setScenarioIdx(0);
    setScore(0);
    setDefendedCount(0);
    setTimeLeft(TIMER_SECONDS);
    setMfaDecision(null);
    setCompleted(false);
  }

  if (completed) {
    return (
      <SimShell badge="LAB COMPLETE" stepLabel="Password & MFA" progressPct={100} score={score}>
        <div className="cs-card">
          <h2 style={{ marginTop: 0, color: "#38bdf8" }}>Password &amp; MFA Simulation Complete</h2>
          <p style={{ fontSize: "1.05rem" }}>
            Final Score: <strong>{score} XP</strong>
          </p>
          <p style={{ color: "var(--text-muted)" }}>
            Defended Scenarios:{" "}
            <strong>
              {defendedCount} / {MFA_SCENARIOS.length}
            </strong>{" "}
            · Final Password Rating: <strong>{analysis.label}</strong>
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
      badge="PASSWORD & MFA"
      stepLabel={`SCENARIO ${scenarioIdx + 1} / ${MFA_SCENARIOS.length}`}
      progressPct={((scenarioIdx + (mfaDecision ? 1 : 0)) / MFA_SCENARIOS.length) * 100}
      timeLeft={timeLeft}
      score={score}
    >
      <div className="cs-card">
        <h2 style={{ color: "#38bdf8", marginTop: 0 }}>Password &amp; MFA Defense Simulator</h2>

        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="cs-code"
          style={{
            width: "100%",
            marginTop: "0.75rem",
            color: "#ffffff",
            boxSizing: "border-box",
          }}
        />

        <div className="cs-progress-track" style={{ height: 10, margin: "1rem 0" }}>
          <div
            className="cs-progress-fill"
            style={{
              width: `${analysis.score}%`,
              background:
                analysis.score >= 75
                  ? "linear-gradient(90deg, #16a34a, #4ade80)"
                  : "linear-gradient(90deg, #d97706, #fbbf24)",
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
          <span>
            <strong>Status:</strong> {analysis.label}
          </span>
          <span>
            <strong>Crack Time:</strong> {analysis.crackTime}
          </span>
          <span>
            <strong>Entropy:</strong> {analysis.entropy} bits
          </span>
        </div>

        {analysis.tips.length > 0 && (
          <ul style={{ marginTop: "0.75rem", color: "#fbbf24", paddingLeft: "1.25rem" }}>
            {analysis.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        <hr style={{ borderColor: "rgba(148, 163, 184, 0.2)", margin: "1.5rem 0" }} />

        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
          SCENARIO {scenarioIdx + 1} / {MFA_SCENARIOS.length}
        </div>
        <h3 style={{ margin: "0.25rem 0", color: "#f8fafc" }}>{scenario.title}</h3>
        <p style={{ color: "#cbd5e1" }}>{scenario.prompt}</p>

        <div className="cs-actions" style={{ marginTop: "0.75rem" }}>
          <button
            type="button"
            className="cs-btn cs-btn--danger"
            disabled={!!mfaDecision}
            onClick={() => handleDecision("approve")}
          >
            Approve
          </button>
          <button
            type="button"
            className="cs-btn cs-btn--success"
            disabled={!!mfaDecision}
            onClick={() => handleDecision("deny")}
          >
            Deny &amp; Report
          </button>
        </div>

        {mfaDecision && (
          <div className={`cs-feedback ${mfaDecision.defended ? "cs-feedback--ok" : "cs-feedback--bad"}`}>
            <p style={{ margin: 0, fontWeight: 600 }}>{mfaDecision.text}</p>
            <button
              type="button"
              className="cs-btn cs-btn--primary"
              style={{ marginTop: "0.85rem" }}
              onClick={nextScenario}
            >
              {scenarioIdx + 1 < MFA_SCENARIOS.length ? "Next MFA Scenario →" : "Finish Simulation →"}
            </button>
          </div>
        )}
      </div>
    </SimShell>
  );
}