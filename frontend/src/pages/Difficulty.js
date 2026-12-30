import { useNavigate } from "react-router-dom";

function Difficulty() {

  const navigate = useNavigate();

  return (

    <div className="difficulty-page">

      <div className="difficulty-header">

        <div className="difficulty-shield">
          🛡️
        </div>

        <h1>
          Choose Your Difficulty
        </h1>

        <p>
          Select a challenge level and test your cybersecurity skills
        </p>

      </div>


      <div className="difficulty-cards">


        {/* EASY */}

        <div
          className="difficulty-card easy-card"
          onClick={() => navigate("/game/easy")}
        >

          <div className="difficulty-icon">
            🟢
          </div>

          <h2>
            Easy
          </h2>

          <p>
            Perfect for beginners
          </p>

          <div className="difficulty-info">
            🧠 Basic Cybersecurity
          </div>

          <button>
            Start Easy →
          </button>

        </div>


        {/* MEDIUM */}

        <div
          className="difficulty-card medium-card"
          onClick={() => navigate("/game/medium")}
        >

          <div className="difficulty-icon">
            🟡
          </div>

          <h2>
            Medium
          </h2>

          <p>
            Test your knowledge
          </p>

          <div className="difficulty-info">
            🔐 Intermediate Security
          </div>

          <button>
            Start Medium →
          </button>

        </div>


        {/* HARD */}

        <div
          className="difficulty-card hard-card"
          onClick={() => navigate("/game/difficult")}
        >

          <div className="difficulty-icon">
            🔴
          </div>

          <h2>
            Difficult
          </h2>

          <p>
            For cybersecurity experts
          </p>

          <div className="difficulty-info">
            ⚡ Advanced Security
          </div>

          <button>
            Start Difficult →
          </button>

        </div>


      </div>


      <button
        className="difficulty-back"
        onClick={() => navigate("/home")}
      >
        ← Back to Home
      </button>

    </div>

  );
}

export default Difficulty;