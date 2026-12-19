import { useEffect, useMemo, useState } from "react";
import api from "../../services/api.js";

const ACHIEVEMENT_DEFINITIONS = [
  {
    id: "first-lesson",
    icon: "🌱",
    title: "First Steps",
    description: "Complete your first lesson.",
    check: ({ lessonCount }) => lessonCount >= 1,
  },
  {
    id: "five-lessons",
    icon: "📚",
    title: "Knowledge Builder",
    description: "Complete five different lessons.",
    check: ({ lessonCount }) => lessonCount >= 5,
  },
  {
    id: "first-quiz",
    icon: "🧠",
    title: "Quiz Starter",
    description: "Complete your first quiz.",
    check: ({ quizCount }) => quizCount >= 1,
  },
  {
    id: "perfect-quiz",
    icon: "⭐",
    title: "Perfect Score",
    description: "Earn 100% on a quiz attempt.",
    check: ({ hasPerfectQuiz }) => hasPerfectQuiz,
  },
  {
    id: "course-finisher",
    icon: "🏆",
    title: "Course Finisher",
    description: "Complete all lessons in an enrolled course.",
    check: ({ hasCompletedCourse }) => hasCompletedCourse,
  },
];

function Achievements() {
  const [records, setRecords] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const progressRecords = api.getProgress();
      const enrolledCourses = api.getStudentCourses();
      setRecords(Array.isArray(progressRecords) ? progressRecords : []);
      setCourses(Array.isArray(enrolledCourses) ? enrolledCourses : []);
      setError("");
    } catch (err) {
      setError(err.message || "Achievements are currently unavailable.");
    }
  }, []);

  const stats = useMemo(() => {
    const completedLessonKeys = new Set(
      records
        .filter((record) => record.type === "lesson_completed")
        .map((record) =>
          `${String(record.courseId || "")}:${String(
            record.lessonId ?? record.referenceId ?? record.id
          )}`
        )
    );
    const quizAttempts = records.filter(
      (record) => record.type === "quiz_completed"
    );

    return {
      lessonCount: completedLessonKeys.size,
      quizCount: quizAttempts.length,
      hasPerfectQuiz: quizAttempts.some((attempt) => {
        const score = Number(attempt.score);
        const maxScore = Number(attempt.maxScore);
        return maxScore > 0 && score === maxScore;
      }),
      hasCompletedCourse: courses.some(
        (course) =>
          course.progress?.available && Number(course.progress.percent) >= 100
      ),
    };
  }, [records, courses]);

  const achievements = ACHIEVEMENT_DEFINITIONS.map((achievement) => ({
    ...achievement,
    unlocked: achievement.check(stats),
  }));
  const unlockedCount = achievements.filter(
    (achievement) => achievement.unlocked
  ).length;

  return (
    <section className="achievements-section" aria-labelledby="achievements-title">
      <div className="achievements-heading">
        <div>
          <p className="dashboard-eyebrow">CELEBRATE YOUR PROGRESS</p>
          <h2 id="achievements-title">Achievements &amp; Badges</h2>
          <p>Every milestone is a step forward in your learning journey.</p>
        </div>
        <span className="achievements-count">
          {unlockedCount} / {achievements.length} unlocked
        </span>
      </div>

      {error ? (
        <p className="dashboard-data-error" role="alert">{error}</p>
      ) : (
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article
              className={`achievement-card${achievement.unlocked ? " is-unlocked" : " is-locked"}`}
              key={achievement.id}
              aria-label={`${achievement.title}: ${achievement.unlocked ? "unlocked" : "locked"}`}
            >
              <span className="achievement-icon" aria-hidden="true">
                {achievement.unlocked ? achievement.icon : "🔒"}
              </span>
              <div className="achievement-copy">
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
                <span className="achievement-status">
                  {achievement.unlocked ? "Unlocked" : "Keep learning to unlock"}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Achievements;
