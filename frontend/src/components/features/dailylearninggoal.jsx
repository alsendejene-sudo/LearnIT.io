import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import api from "../../services/api.js";

const GOAL_STORAGE_PREFIX = "langolearning_daily_goal_v1";
const GOAL_OPTIONS = [1, 2, 3];

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLessonKey(record) {
  return `${String(record.courseId || "")}:${String(
    record.lessonId ?? record.referenceId ?? record.id
  )}`;
}

function DailyLearningGoal() {
  const { user } = useAuth();
  const [goal, setGoal] = useState(1);
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) return;

    const storageKey = `${GOAL_STORAGE_PREFIX}_${user.id}`;
    try {
      const savedGoal = Number(window.localStorage.getItem(storageKey));
      if (GOAL_OPTIONS.includes(savedGoal)) setGoal(savedGoal);

      const progressRecords = api.getProgress();
      setRecords(Array.isArray(progressRecords) ? progressRecords : []);
      setError("");
    } catch (err) {
      setError(err.message || "Your daily goal could not be loaded.");
    }
  }, [user?.id]);

  const todayCount = useMemo(() => {
    const today = getLocalDateKey();
    const completedToday = records.filter((record) => {
      if (record.type !== "lesson_completed" || !record.createdAt) return false;
      const date = new Date(record.createdAt);
      return !Number.isNaN(date.getTime()) && getLocalDateKey(date) === today;
    });

    return new Set(completedToday.map(getLessonKey)).size;
  }, [records]);

  const progressPercent = Math.min(100, Math.round((todayCount / goal) * 100));
  const remaining = Math.max(0, goal - todayCount);

  function chooseGoal(nextGoal) {
    setGoal(nextGoal);
    if (!user?.id) return;

    try {
      window.localStorage.setItem(
        `${GOAL_STORAGE_PREFIX}_${user.id}`,
        String(nextGoal)
      );
      setError("");
    } catch {
      setError("Your goal could not be saved on this device.");
    }
  }

  return (
    <section className="daily-goal-section dashboard-card" aria-labelledby="daily-goal-title">
      <div className="daily-goal-heading">
        <div>
          <p className="dashboard-eyebrow">BUILD A DAILY HABIT</p>
          <h2 id="daily-goal-title">Daily Learning Goal</h2>
          <p>Choose a lesson target and make a little progress each day.</p>
        </div>
        <span className="daily-goal-date">{new Date().toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}</span>
      </div>

      <div className="daily-goal-target">
        <span>Daily target</span>
        <div className="daily-goal-options" role="group" aria-label="Choose daily lesson target">
          {GOAL_OPTIONS.map((option) => (
            <button
              type="button"
              key={option}
              className={`daily-goal-option${goal === option ? " is-selected" : ""}`}
              aria-pressed={goal === option}
              onClick={() => chooseGoal(option)}
            >
              {option} {option === 1 ? "lesson" : "lessons"}
            </button>
          ))}
        </div>
      </div>

      <div className="daily-goal-progress-copy">
        <strong>{todayCount} of {goal} {goal === 1 ? "lesson" : "lessons"}</strong>
        <span>{remaining === 0 ? "Daily goal completed!" : `${remaining} more to reach your goal`}</span>
      </div>
      <div
        className="daily-goal-progress-track"
        role="progressbar"
        aria-label="Daily lesson goal progress"
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={Math.min(todayCount, goal)}
      >
        <span style={{ width: `${progressPercent}%` }} />
      </div>
      {error && <p className="daily-goal-error" role="alert">{error}</p>}
    </section>
  );
}

export default DailyLearningGoal;
