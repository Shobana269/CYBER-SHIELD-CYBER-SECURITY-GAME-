import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SimShell from "./components/SimShell";
import { saveScore } from "./utils/leaderboard";

const SCENARIOS = [
  {
    id: "phish-1",
    senderName: "Secure Bank Alerts",
    senderEmail: "security-alert@secure-bank-support.com",
    replyTo: "verify@urgent-reset-portal.ru",
    subject: "URGENT: Your Account Will Be Suspended in 24 Hours",
    spfStatus: "FAIL",
    dkimStatus: "MISSING",
    body: [
      "Dear Customer,",
      "We detected unusual login activity on your primary account from an unrecognized device.",
      "To prevent permanent suspension within 24 hours, verify your credentials immediately using the portal below.",
    ],
    linkText: "VIEW ACCOUNT",
    actualUrl: "http://secure-bank-verify.ru-login-auth.com/session",
    attachment: { name: "Account_Lock_Notice.html", size: "48 KB" },
    isPhishing: true,
    iocs: [
      "SPF FAIL & missing DKIM signature",
      "Mismatched Reply-To domain (.ru)",
      "Generic greeting ('Dear Customer')",
      "Urgency / 24-hour threat pressure",
      "Suspicious HTTP lookalike URL",
    ],
    explanation:
      "Credential-harvesting phishing email. Inspecting headers and link targets catches it before clicking.",
  },
  {
    id: "phish-2",
    senderName: "IT Helpdesk",
    senderEmail: "helpdesk@company-portal.com",
    replyTo: "helpdesk@company-portal.com",
    subject: "Scheduled Maintenance: VPN Client Update Tonight",
    spfStatus: "PASS",
    dkimStatus: "PASS",
    body: [
      "Hi Team,",
      "Our scheduled VPN gateway maintenance window runs tonight from 11:00 PM to 11:45 PM IST.",
      "No action is required on your end. Use the internal portal if you need help afterward.",
    ],
    linkText: "View Maintenance Status",
    actualUrl: "https://status.company-portal.com/maintenance",
    attachment: null,
    isPhishing: false,
    iocs: [],
    explanation:
      "Legitimate notice: SPF/DKIM PASS, matching Reply-To, HTTPS internal link, and no credential prompt.",
  },
  {
    id: "phish-3",
    senderName: "HR Payroll Desk",
    senderEmail: "payroll@hr-benefits-update.com",
    replyTo: "hr-docs@mail-archive-check.xyz",
    subject: "Action Required: Revised Tax Declaration Form (PDF)",
    spfStatus: "FAIL",
    dkimStatus: "FAIL",
    body: [
      "Employee,",
      "Your Q4 tax withholding sheet failed automated validation. Open the attached form and sign in to re-submit.",
    ],
    linkText: "Open Tax Portal",
    actualUrl: "https://hr-benefits-update.xyz/sso-verify",
    attachment: { name: "Q4_Tax_Form.pdf.exe", size: "1.4 MB" },
    isPhishing: true,
    iocs: [
      "SPF & DKIM both FAIL",
      "Double-extension executable attachment (.pdf.exe)",
      "Mismatched Reply-To domain (.xyz)",
    ],
    explanation:
      "Malware + credential lure using a double-extension attachment and failing authentication headers.",
  },
];

const TIMER_SECONDS = 30;

export default function PhishingSimulation() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [showHeaders, setShowHeaders] = useState(false);
  const [hoveredUrl, setHoveredUrl] = useState(null);
  const [decision, setDecision] = useState(null);

  const isFinished = index >= SCENARIOS.length;
  const email = SCENARIOS[index];

  useEffect(() => {
    if (isFinished || decision) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setHistory((h) => [
            ...h,
            {
              id: email.id,
              subject: email.subject,
              correct: false,
              xpEarned: 0,
              outcome: "Timed out",
            },
          ]);
          setDecision({
            correct: false,
            message: "Time expired: incident escalated automatically for review.",
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [index, decision, isFinished, email]);

  function evaluate(action) {
    if (decision || !email) return;
    let correct = false;
    let message = "";
    let outcome = "";

    if (action === "click") {
      outcome = "Clicked link";
      message = email.isPhishing
        ? "Simulated compromise: you clicked a malicious credential-harvesting link."
        : "Safe destination, though verifying headers first is best practice.";
    } else if (action === "report") {
      correct = email.isPhishing;
      outcome = correct ? "Reported phishing" : "False positive";
      message = correct
        ? "SOC Alert Verified: phishing attempt reported."
        : "False positive: this email passed SPF/DKIM and was legitimate.";
    } else {
      correct = !email.isPhishing;
      outcome = correct ? "Verified legitimate" : "Missed phishing";
      message = correct
        ? "Correct: legitimate operational notice."
        : "Missed threat: multiple phishing IOCs were present.";
    }

    const xpEarned = correct ? 100 + timeLeft * 2 : 0;
    if (xpEarned > 0) setScore((s) => s + xpEarned);
    setHistory((h) => [
      ...h,
      { id: email.id, subject: email.subject, correct, xpEarned, outcome },
    ]);
    setDecision({ correct, message });
  }

  function nextEmail() {
    if (index + 1 >= SCENARIOS.length) {
      const correctCount = history.filter((item) => item.correct).length;
      saveScore({
        mode: "Phishing Simulation",
        score,
        details: `Accuracy: ${correctCount}/${SCENARIOS.length}`,
      });
    }
    setDecision(null);
    setShowHeaders(false);
    setHoveredUrl(null);
    setTimeLeft(TIMER_SECONDS);
    setIndex((i) => i + 1);
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setHistory([]);
    setDecision(null);
    setShowHeaders(false);
    setHoveredUrl(null);
    setTimeLeft(TIMER_SECONDS);
  }

  if (isFinished) {
    const correctCount = history.filter((item) => item.correct).length;
    return (
      <SimShell badge="LAB COMPLETE" stepLabel="Phishing Lab" progressPct={100} score={score}>
        <div className="cs-card">
          <h2 style={{ marginTop: 0, color: "#38bdf8" }}>SOC Inbox Simulation Complete</h2>
          <p style={{ fontSize: "1.05rem" }}>
            Final Score: <strong>{score} XP</strong> · Accuracy:{" "}
            <strong>
              {correctCount} / {SCENARIOS.length}
            </strong>
          </p>

          <div style={{ display: "grid", gap: "0.65rem", margin: "1.25rem 0" }}>
            {history.map((item, i) => (
              <div
                key={`${item.id}-${i}`}
                className="cs-code"
                style={{
                  borderColor: item.correct ? "rgba(34, 197, 94, 0.45)" : "rgba(239, 68, 68, 0.45)",
                  color: "#e2e8f0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>{item.subject}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.outcome}</div>
                </div>
                <strong style={{ color: item.correct ? "#4ade80" : "#f87171" }}>
                  +{item.xpEarned} XP
                </strong>
              </div>
            ))}
          </div>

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
      badge="PHISHING LAB"
      stepLabel={`INCIDENT ${index + 1} / ${SCENARIOS.length}`}
      progressPct={((index + (decision ? 1 : 0)) / SCENARIOS.length) * 100}
      timeLeft={timeLeft}
      score={score}
    >
      <div className="cs-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "1rem",
            flexWrap: "wrap",
            borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
            paddingBottom: "1rem",
          }}
        >
          <div>
            <div>
              <strong>{email.senderName}</strong> &lt;{email.senderEmail}&gt;
            </div>
            <div style={{ color: "#38bdf8", fontWeight: 700, marginTop: 4 }}>{email.subject}</div>
          </div>
          <button
            type="button"
            className="cs-btn cs-btn--ghost"
            style={{ padding: "0.45rem 0.9rem", fontSize: "0.85rem" }}
            onClick={() => setShowHeaders((v) => !v)}
          >
            {showHeaders ? "Hide Headers" : "Inspect Headers"}
          </button>
        </div>

        {showHeaders && (
          <div className="cs-code" style={{ marginTop: "1rem" }}>
            <div>
              <strong>Reply-To:</strong> {email.replyTo}
            </div>
            <div>
              <strong>SPF:</strong> {email.spfStatus} | <strong>DKIM:</strong> {email.dkimStatus}
            </div>
          </div>
        )}

        <div style={{ padding: "1.25rem 0" }}>
          {email.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
          <button
            type="button"
            className="cs-btn cs-btn--primary"
            style={{ background: "#0284c7", color: "#fff" }}
            onMouseEnter={() => setHoveredUrl(email.actualUrl)}
            onMouseLeave={() => setHoveredUrl(null)}
            onClick={() => evaluate("click")}
          >
            {email.linkText}
          </button>
          <div style={{ marginTop: "0.45rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Hover button to inspect target URL
          </div>
          {hoveredUrl && (
            <div className="cs-code" style={{ marginTop: "0.5rem", color: "#fbbf24" }}>
              Target URL: <code>{hoveredUrl}</code>
            </div>
          )}
          {email.attachment && (
            <div style={{ marginTop: "0.9rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Attachment: {email.attachment.name} ({email.attachment.size})
            </div>
          )}
        </div>

        <div className="cs-actions" style={{ marginTop: "0.5rem" }}>
          <button
            type="button"
            className="cs-btn cs-btn--danger"
            style={{ flex: 1 }}
            disabled={!!decision}
            onClick={() => evaluate("report")}
          >
            Report Phishing to SOC
          </button>
          <button
            type="button"
            className="cs-btn cs-btn--success"
            style={{ flex: 1 }}
            disabled={!!decision}
            onClick={() => evaluate("legit")}
          >
            Mark Legitimate
          </button>
        </div>

        {decision && (
          <div className={`cs-feedback ${decision.correct ? "cs-feedback--ok" : "cs-feedback--bad"}`}>
            <strong>{decision.message}</strong>
            <p style={{ margin: "0.5rem 0" }}>{email.explanation}</p>
            {email.iocs.length > 0 && (
              <ul style={{ margin: "0 0 0.9rem", paddingLeft: "1.25rem" }}>
                {email.iocs.map((ioc) => (
                  <li key={ioc}>{ioc}</li>
                ))}
              </ul>
            )}
            <button type="button" className="cs-btn cs-btn--primary" onClick={nextEmail}>
              {index + 1 < SCENARIOS.length ? "Next Email →" : "Finish Simulation →"}
            </button>
          </div>
        )}
      </div>
    </SimShell>
  );
}