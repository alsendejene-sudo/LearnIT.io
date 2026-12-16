import { useEffect, useState } from "react";
import api from "../../services/api.js";

function ProgressTracker() {
  const [summary, setSummary] = useState({
    lessonsCompleted: 0,
    quizzesCompleted: 0,
    averageQuizScore: null,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const studentSummary = api.getStudentLearningSummary();
      setSummary(studentSummary);
      setError("");
    } catch (err) {
      setError(err.message || "Your learning progress is unavailable.");
    }
  }, []);

  return (
    <section className="progress-tracker dashboard-card">
      <div className="progress-tracker-heading">
        <div>
          <p className="dashboard-eyebrow">YOUR LEARNING</p>
          <h2>Progress overview</h2>
        </div>
        <span className="progress-tracker-icon" aria-hidden="true">↗</span>
      </div>

      {error ? (
        <p className="progress-tracker-message" role="alert">{error}</p>
      ) : (
        <div className="progress-tracker-metrics">
          <div>
            <strong>{summary.lessonsCompleted}</strong>
            <span>Lessons completed</span>
          </div>
          <div>
            <strong>{summary.quizzesCompleted}</strong>
            <span>Quizzes completed</span>
          </div>
          <div>
            <strong>
              {summary.averageQuizScore === null
                ? "—"
                : `${summary.averageQuizScore}%`}
            </strong>
            <span>Average quiz score</span>
          </div>
        </div>
      )}
      <p className="progress-tracker-note">
        Your progress updates as you complete learning activities.
      </p>
    </section>
  );
}

export default ProgressTracker;
