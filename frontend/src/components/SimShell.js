import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/simTheme.css";

export default function SimShell({
  badge,
  stepLabel,
  progressPct = 0,
  timeLeft,
  score,
  children,
}) {
  const navigate = useNavigate();

  return (
    <div className="cs-shell">
      <div className="cs-container">
        <div className="cs-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
            <span className="cs-badge">{badge}</span>
            {stepLabel && (
              <span style={{ color: "var(--text-muted)", fontSize: "0.88rem", fontWeight: 600 }}>
                {stepLabel}
              </span>
            )}
          </div>

          <div className="cs-metrics">
            {typeof timeLeft === "number" && (
              <span className={`cs-pill ${timeLeft <= 10 ? "cs-pill--danger" : ""}`}>
                ⏱ {timeLeft}s
              </span>
            )}
            {typeof score === "number" && (
              <span className="cs-pill cs-pill--xp">⚡ {score} XP</span>
            )}
            <button
              type="button"
              className="cs-btn cs-btn--ghost"
              style={{ padding: "0.35rem 0.75rem", fontSize: "0.82rem" }}
              onClick={() => navigate("/home")}
            >
              Hub
            </button>
          </div>
        </div>

        <div className="cs-progress-track">
          <div
            className="cs-progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>

        {children}
      </div>
    </div>
  );
}