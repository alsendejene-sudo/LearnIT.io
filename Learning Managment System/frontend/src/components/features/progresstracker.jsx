
import { useEffect, useState } from "react";

const PROGRESS_KEY = "langolearning_progress";

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
      lessonsCompleted: 0,
      wordsLearned: 0,
      dailyStreak: 0,
    };
  } catch {
    return {
      lessonsCompleted: 0,
      wordsLearned: 0,
      dailyStreak: 0,
    };
  }
}

function ProgressTracker() {
  const [progress, setProgress] = useState(getProgress);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  function updateProgress(type) {
    setProgress((previous) => ({
      ...previous,
      [type]: previous[type] + 1,
    }));
  }

  return (
    <section className="progress-tracker">
      <h2>My Learning Progress</h2>

      <div>
        <h3>{progress.lessonsCompleted}</h3>
        <p>Lessons Completed</p>
        <button onClick={() => updateProgress("lessonsCompleted")}>
          Complete a Lesson
        </button>
      </div>

      <div>
        <h3>{progress.wordsLearned}</h3>
        <p>Words Learned</p>
        <button onClick={() => updateProgress("wordsLearned")}>
          Learn a Word
        </button>
      </div>

      <div>
        <h3>{progress.dailyStreak}</h3>
        <p>Learning Streak</p>
        <button onClick={() => updateProgress("dailyStreak")}>
          Increase Streak
        </button>
      </div>
    </section>
  );
}

export default ProgressTracker;
