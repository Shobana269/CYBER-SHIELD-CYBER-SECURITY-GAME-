import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { getScores } from "../utils/leaderboard";
import CyberPulseArt from "../components/CyberPulseArt";
import SocParticleCanvas from "../components/SocParticleCanvas";
import "../styles/simTheme.css";

const LABS = [
  {
    title: "Phishing Simulator",
    tag: "EMAIL SOC",
    desc: "Inspect SPF/DKIM headers, hover links, and report credential lures.",
    cta: "Launch Lab →",
    path: "/phishing-simulation",
    accent: "#38bdf8",
  },
  {
    title: "Password & MFA Lab",
    tag: "IDENTITY",
    desc: "Test entropy & crack times, then defend against MFA fatigue prompts.",
    cta: "Launch Lab →",
    path: "/password-simulation",
    accent: "#22d3ee",
  },
  {
    title: "Malware Defense",
    tag: "ENDPOINT",
    desc: "Triage double-extension binaries, scripts, and quarantine payloads.",
    cta: "Launch Lab →",
    path: "/malware-simulation",
    accent: "#4ade80",
  },
  {
    title: "Security Alert Triage",
    tag: "INCIDENT",
    desc: "Contain impossible-travel logins and brute-force SSH spikes.",
    cta: "Launch Lab →",
    path: "/security-alert-simulation",
    accent: "#fbbf24",
  },
  {
    title: "Network Threat Lab",
    tag: "PCAP / C2",
    desc: "Spot periodic C2 beaconing and internal SYN flood scans.",
    cta: "Launch Lab →",
    path: "/network-threat-simulation",
    accent: "#60a5fa",
  },
  {
    title: "Leaderboard",
    tag: "RANKINGS",
    desc: "Review saved XP runs, accuracy streaks, and reset local history.",
    cta: "View Board →",
    path: "/leaderboard",
    accent: "#a78bfa",
  },
];

export default function Home() {
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const scores = getScores();
    const bestXp = scores.length > 0 ? Math.max(...scores.map((s) => s.score || 0)) : 0;
    return { runs: scores.length, bestXp };
  }, []);

  return (
    <div
      className="cs-shell cs-home-shell"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <SocParticleCanvas density={44} />

      <div className="cs-home-wrap" style={{ position: "relative", zIndex: 1 }}>
        {/* Top Command Bar */}
        <motion.header
          className="cs-home-header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 230, damping: 24 }}
        >
          <div>
            <span className="cs-badge">🛡️ CYBERSHIELD SOC HUB</span>
            <motion.h1
              className="cs-home-title cs-glitch-text"
              data-text="Welcome to CyberShield"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 22, delay: 0.05 }}
            >
              Welcome to <span>CyberShield</span>
            </motion.h1>
            <p className="cs-home-subtitle">
              Interactive threat-triage labs, live timers, and persistent XP tracking.
            </p>
          </div>

          <div className="cs-home-kpis">
            <div className="cs-kpi">
              <small>BEST RUN</small>
              <strong>{stats.bestXp} XP</strong>
            </div>
            <div className="cs-kpi">
              <small>COMPLETED</small>
              <strong>{stats.runs}</strong>
            </div>
            <motion.button
              type="button"
              className="cs-btn cs-btn--ghost"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/leaderboard")}
            >
              Leaderboard
            </motion.button>
          </div>
        </motion.header>

        {/* Hero Action Bento */}
        <section className="cs-hero-bento">
          <motion.div
            className="cs-card cs-hero-card"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.1 }}
          >
            <span className="cs-badge">CAMPAIGN MODE</span>
            <h2 style={{ margin: "0.65rem 0 0.4rem" }}>Difficulty Defense Sandbox</h2>
            <p style={{ color: "var(--text-muted)", margin: 0 }}>
              Scale scenario pressure across Easy, Medium, and Difficult waves.
            </p>
            <div className="cs-actions">
              <motion.button
                type="button"
                className="cs-btn cs-btn--primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/difficulty")}
              >
                🚀 Start Challenge
              </motion.button>
              <motion.button
                type="button"
                className="cs-btn cs-btn--ghost"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate("/difficulty")}
              >
                Explore Challenges
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="cs-card cs-pillars-card"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.14 }}
          >
            <CyberPulseArt />
          </motion.div>
        </section>

        {/* Uniform Bento Simulation Grid */}
        <section className="cs-bento-grid" aria-label="Cybersecurity Simulations">
          {LABS.map((lab, i) => (
            <motion.article
              key={lab.path}
              className="cs-card cs-bento-card"
              style={{ "--lab-accent": lab.accent }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.16 + i * 0.06 }}
              whileHover={{ y: -5, scale: 1.012 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="cs-bento-top">
                <span className="cs-lab-tag">{lab.tag}</span>
              </div>
              <h3 className="cs-bento-title">{lab.title}</h3>
              <p className="cs-bento-desc">{lab.desc}</p>
              <button
                type="button"
                className="cs-btn cs-btn--ghost cs-bento-btn"
                onClick={() => navigate(lab.path)}
              >
                {lab.cta}
              </button>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  );
}