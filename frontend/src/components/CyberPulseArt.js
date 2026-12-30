import React, { useEffect, useRef, useState } from "react";

const TELEMETRY_EVENTS = [
  { chip: "PHISHING BLOCKED", status: "SPF/DKIM mismatch quarantined on MX-02", tone: "#38bdf8" },
  { chip: "MFA VERIFIED", status: "Number-matching challenge approved via FIDO2", tone: "#4ade80" },
  { chip: "PCAP CLEAN", status: "Zero anomalous SYN floods across VLAN-10", tone: "#22d3ee" },
  { chip: "C2 ISOLATED", status: "Beaconing socket 185.220.x.x sinkholed", tone: "#fbbf24" },
];

export default function CyberPulseArt({ compact = false }) {
  const stageRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [pingKey, setPingKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TELEMETRY_EVENTS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  function handlePointerMove(e) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      mx: Math.round(px * 100),
      my: Math.round(py * 100),
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  }

  function triggerScan(idx) {
    if (typeof idx === "number") setActiveIdx(idx);
    setPingKey((k) => k + 1);
  }

  const current = TELEMETRY_EVENTS[activeIdx];

  return (
    <div
      ref={stageRef}
      className={`cs-anim-stage cs-anim-stage--interactive ${compact ? "cs-anim-stage--compact" : ""}`}
      style={{
        "--rx": `${tilt.rx}deg`,
        "--ry": `${tilt.ry}deg`,
        "--mx": `${tilt.mx}%`,
        "--my": `${tilt.my}%`,
        "--pulse-color": current.tone,
      }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={() => triggerScan()}
      role="button"
      tabIndex={0}
      aria-label="Interactive CyberShield radar telemetry"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerScan();
        }
      }}
    >
      <div className="cs-spotlight" />
      <div className="cs-radar-ring cs-radar-ring--outer" />
      <div className="cs-radar-ring cs-radar-ring--inner" />
      <div className="cs-scan-line" />
      <div key={pingKey} className="cs-ping-wave" />

      <svg className="cs-shield-svg" viewBox="0 0 120 136" fill="none">
        <defs>
          <linearGradient id="csShieldGrad" x1="16" y1="10" x2="104" y2="126">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
        </defs>
        <path
          d="M60 10L104 28V66C104 96 85 117 60 126C35 117 16 96 16 66V28L60 10Z"
          stroke="url(#csShieldGrad)"
          strokeWidth="3.5"
          fill="rgba(2, 10, 24, 0.78)"
        />
        <path
          d="M42 67L54 79L80 53"
          stroke="#4ade80"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <>
          <button
            type="button"
            className={`cs-float-chip cs-float-chip--tl ${activeIdx === 0 ? "is-active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              triggerScan(0);
            }}
          >
            PHISHING BLOCKED
          </button>

          <button
            type="button"
            className={`cs-float-chip cs-float-chip--tr ${activeIdx === 1 ? "is-active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              triggerScan(1);
            }}
          >
            MFA VERIFIED
          </button>

          <div className="cs-telemetry-bar">
            <span className="cs-telemetry-dot" />
            <span className="cs-telemetry-text">{current.status}</span>
          </div>
        </>
      )}
    </div>
  );
}