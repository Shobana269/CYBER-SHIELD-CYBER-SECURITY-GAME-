import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="cs-shell">
          <div className="cs-container">
            <div className="cs-card">
              <h2 style={{ marginTop: 0, color: "#f87171" }}>Simulation View Interrupted</h2>
              <p style={{ color: "var(--text-muted)" }}>
                A rendering error occurred in this lab. Reload or return to the hub.
              </p>
              <div className="cs-actions">
                <button
                  type="button"
                  className="cs-btn cs-btn--primary"
                  onClick={() => window.location.assign("/home")}
                >
                  Back to Hub
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}