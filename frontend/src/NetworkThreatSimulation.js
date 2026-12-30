import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SimShell from "./components/SimShell";
import { saveScore } from "./utils/leaderboard";

const SCENARIOS = [
  {
    id: "net-1",
    packet: "SRC: 198.51.100.14 → DST: 10.0.0.5 | PORT: 8443 | INTERVAL: every 15s | PROTO: TCP",
    question:
      "What network threat does this periodic outbound traffic to a non-standard port most likely indicate?",
    options: [
      { id: "c2", label: "Command & Control (C2) beaconing", correct: true },
      { id: "ntp", label: "Normal NTP time sync", correct: false },
      { id: "dhcp", label: "Local DHCP lease renewal", correct: false },
    ],
    explanation:
      "Regular interval outbound connections to unknown external IPs on non-standard ports (like 8443) are a classic C2 beacon indicator.",
  },
  {
    id: "net-2",
    packet: "SRC: 192.168.1.99 → DST: 192.168.1.0/24 | PORTS: 22, 80, 443, 445, 3389 (1,200 SYN/sec)",
    question: "How should you respond to this internal SYN flood/scan spike?",
    options: [
      { id: "isolate", label: "Isolate 192.168.1.99 VLAN/host & inspect for lateral movement", correct: true },
      { id: "open", label: "Open ports 445 and 3389 on the firewall", correct: false },
      { id: "disable", label: "Disable IDS logging to reduce noise", correct: false },
    ],
    explanation:
      "Rapid internal SYN probes across SSH/SMB/RDP indicate host discovery and lateral movement attempts.",
  },
];

const TIMER_SECONDS = 30;

export default function NetworkThreatSimulation() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [decision, setDecision] = useState(null);

  const isFinished = index >= SCENARIOS.length;
  const item = SCENARIOS[index];

  useEffect(() => {
    if (isFinished || decision) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setDecision({ correct: false, message: "Time expired: packet capture flagged for review." });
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
      message: opt.correct ? `Threat identified (+${xp} XP)` : "Incorrect classification.",
    });
  }

  function nextPacket() {
    if (index + 1 >= SCENARIOS.length) {
      saveScore({
        mode: "Network Threat Lab",
        score,
        details: `Identified: ${correctCount}/${SCENARIOS.length}`,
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
      <SimShell badge="LAB COMPLETE" stepLabel="Network Threat Lab" progressPct={100} score={score}>
        <div className="cs-card">
          <h2 style={{ marginTop: 0, color: "#38bdf8" }}>Network Threat Lab Complete</h2>
          <p style={{ fontSize: "1.05rem" }}>
            Final Score: <strong>{score} XP</strong> · Identified:{" "}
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
      badge="NETWORK LAB"
      stepLabel={`CAPTURE ${index + 1} / ${SCENARIOS.length}`}
      progressPct={((index + (decision ? 1 : 0)) / SCENARIOS.length) * 100}
      timeLeft={timeLeft}
      score={score}
    >
      <div className="cs-card">
        <h2 style={{ color: "#38bdf8", marginTop: 0 }}>Network Packet Triage</h2>
        <div className="cs-code">{item.packet}</div>
        <p style={{ marginTop: "1rem" }}>{item.question}</p>

        <div style={{ display: "grid", gap: "0.65rem" }}>
          {item.options.map((opt) => (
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
            <p style={{ margin: "0.45rem 0 0.85rem" }}>{item.explanation}</p>
            <button type="button" className="cs-btn cs-btn--primary" onClick={nextPacket}>
              {index + 1 < SCENARIOS.length ? "Next Capture →" : "Finish Simulation →"}
            </button>
          </div>
        )}
      </div>
    </SimShell>
  );
}