import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import CyberPulseArt from "../components/CyberPulseArt";
import "../styles/simTheme.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-page">
      <div className="cyber-animation">
        <div className="attack-card attack-1">
          🎣
          <span>PHISHING<br />DETECTED</span>
        </div>

        <div className="attack-card attack-2">
          🦠
          <span>MALWARE<br />BLOCKED</span>
        </div>

        <div className="attack-card attack-3">
          🔐
          <span>PASSWORD<br />ATTACK</span>
        </div>

        <div className="attack-card attack-4">
          🌐
          <span>NETWORK<br />THREAT</span>
        </div>

        <div className="attack-card attack-5">
          ⚠️
          <span>SECURITY<br />ALERT</span>
        </div>

        <div className="cyber-circle circle-1"></div>
        <div className="cyber-circle circle-2"></div>
      </div>

      <div className="login-box">
        <CyberPulseArt compact />

        <h1>CyberShield</h1>

        <p className="login-subtitle">Learn. Defend. Protect.</p>

        <h2>Welcome Back</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-button">
            🔐 Login Securely
          </button>
        </form>

        <p className="register-text">
          Don't have an account?{" "}
          <Link to="/register" className="login-link">
            📝 Create New Account
          </Link>
        </p>

        <p className="security-status">🟢 SYSTEM SECURE</p>
      </div>
    </div>
  );
}

export default Login;