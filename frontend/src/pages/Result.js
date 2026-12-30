import { useLocation, useNavigate } from "react-router-dom";
import { auth, database } from "../firebase";
import { ref, push } from "firebase/database";
import { useEffect } from "react";

function Result() {

  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state?.score || 0;
  const total = location.state?.total || 3;

  const percentage = Math.round((score / total) * 100);

  let message = "";
  let emoji = "";

  if (percentage === 100) {
    message = "Perfect Cyber Defender!";
    emoji = "🏆";
  } 
  else if (percentage >= 70) {
    message = "Excellent Work!";
    emoji = "🛡️";
  } 
  else if (percentage >= 40) {
    message = "Good Effort!";
    emoji = "💪";
  } 
  else {
    message = "Keep Learning!";
    emoji = "📚";
  }


  useEffect(() => {

    const user = auth.currentUser;

    if (!user) {
      return;
    }

    const resultRef = ref(
      database,
      `users/${user.uid}/results`
    );

    push(resultRef, {
      score: score,
      total: total,
      percentage: percentage,
      date: new Date().toISOString()
    });

  }, [score, total, percentage]);


  return (

    <div className="result-page">

      <div className="result-card">

        <div className="result-icon">
          {emoji}
        </div>

        <p className="result-label">
          CYBERSHIELD QUIZ COMPLETE
        </p>

        <h1>
          {message}
        </h1>

        <p className="result-subtitle">
          Your cybersecurity challenge is complete.
        </p>


        <div className="final-score">

          <span>
            YOUR SCORE
          </span>

          <strong>
            {score} / {total}
          </strong>

        </div>


        <div className="percentage">

          <div
            className="percentage-circle"
            style={{
              "--percentage": `${percentage}%`
            }}
          >

            <span>
              {percentage}%
            </span>

          </div>

        </div>


        <div className="result-buttons">

          <button
            className="play-again-btn"
            onClick={() => navigate("/difficulty")}
          >
            🔄 Play Again
          </button>

          <button
            className="home-result-btn"
            onClick={() => navigate("/home")}
          >
            🏠 Home
          </button>

        </div>

      </div>

    </div>

  );

}

export default Result;