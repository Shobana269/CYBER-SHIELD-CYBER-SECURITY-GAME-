import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

function Register() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {

    e.preventDefault();

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Registration Successful!");

      navigate("/");

    } catch (error) {

      alert(error.message);

    }

  };


  return (

    <div className="login-page">

      {/* Animated Cyber Attack Background */}

      <div className="cyber-animation">

        <div className="attack-card attack-1">
          🎣
          <span>
            PHISHING
            <br />
            DETECTED
          </span>
        </div>

        <div className="attack-card attack-2">
          🦠
          <span>
            MALWARE
            <br />
            BLOCKED
          </span>
        </div>

        <div className="attack-card attack-3">
          🔐
          <span>
            PASSWORD
            <br />
            ATTACK
          </span>
        </div>

        <div className="attack-card attack-4">
          🌐
          <span>
            NETWORK
            <br />
            THREAT
          </span>
        </div>

        <div className="attack-card attack-5">
          ⚠️
          <span>
            SECURITY
            <br />
            ALERT
          </span>
        </div>

        <div className="cyber-circle circle-1"></div>
        <div className="cyber-circle circle-2"></div>

      </div>


      {/* Register Box */}

      <div className="login-box">

        <div className="shield-logo">
          🛡️
        </div>

        <h1>
          CyberShield
        </h1>

        <p className="login-subtitle">
          Learn. Defend. Protect.
        </p>

        <h2>
          Create Account
        </h2>


        <form onSubmit={registerUser}>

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


          <button
            type="submit"
            className="login-button"
          >
            📝 Create Account
          </button>

        </form>


        <p className="register-text">

          Already have an account?{" "}

          <Link
            to="/"
            className="login-link"
          >
            Login
          </Link>

        </p>


        <p className="security-status">
          🟢 SECURE REGISTRATION
        </p>

      </div>

    </div>

  );
}

export default Register;