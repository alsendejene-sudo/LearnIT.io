
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";
import {
  SPANISH_A1_COURSE,
  SPANISH_A1_LESSONS,
} from "../data/spanishA1.js";

function CourseDetail() {
  const { courseId, lessonId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [completedIds, setCompletedIds] = useState([]);
  const [quizCompletedIds, setQuizCompletedIds] = useState([]);
  const [quizScores, setQuizScores] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [practiceChecked, setPracticeChecked] = useState(false);

  const lesson = SPANISH_A1_LESSONS.find(
    (item) => item.id === lessonId
  );

  useEffect(() => {
    try {
      if (user?.role?.toLowerCase() !== "student") {
        setError("This course is available to student accounts.");
        setLoading(false);
        return;
      }

      const enrolledCourses = api.getStudentCourses();
      const enrolledCourse = enrolledCourses.find(
        (item) => String(item.id) === String(courseId)
      );

      if (!enrolledCourse) {
        setError("You are not enrolled in this course.");
        setLoading(false);
        return;
      }

      setCourse(enrolledCourse);

      const records = api.getProgress(user.id);
      const completed = records
        .filter(
          (record) =>
            record.type === "lesson_completed" &&
            String(record.courseId) === String(courseId)
        )
        .map((record) => String(record.lessonId));

      setCompletedIds([...new Set(completed)]);
      // updateProgress appends each attempt to the records array,
      // so reading from the end gives us the newest attempt first.
      const latestScores = {};

      records
        .filter(
          (record) =>
            record.type === "quiz_completed" &&
            String(record.courseId) === String(courseId)
        )
        .reverse()
        .forEach((attempt) => {
          const quizId = String(attempt.quizId);

          if (!latestScores[quizId]) {
            latestScores[quizId] = {
              score: attempt.score,
              maxScore: attempt.maxScore,
              createdAt: attempt.createdAt,
            };
          }
        });

      setQuizScores(latestScores);

      const completedQuizzes = records
  .filter(
    (record) =>
      record.type === "quiz_completed" &&
      String(record.courseId) === String(courseId)
  )
  .map((record) => String(record.quizId));

setQuizCompletedIds([...new Set(completedQuizzes)]);
    } catch (err) {
      setError(err.message || "Unable to load this course.");
    } finally {
      setLoading(false);
    }
  }, [courseId, user?.id, user?.role]);

  useEffect(() => {
    setSelectedAnswer(null);
    setPracticeChecked(false);

    if (!lesson || !user?.id || !course) return;

    try {
      api.updateProgress({
        type: "lesson_accessed",
        courseId: SPANISH_A1_COURSE.id,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        language: "Spanish",
        description: lesson.explanation,
      });
    } catch (err) {
      console.error("Unable to record lesson access:", err);
    }
  }, [lessonId, user?.id, course]);

  function completeLesson() {
    if (!lesson || completedIds.includes(lesson.id)) return;

    try {
      api.updateProgress({
        type: "lesson_completed",
        courseId: SPANISH_A1_COURSE.id,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        language: "Spanish",
      });

      setCompletedIds((current) => [...current, lesson.id]);
      navigate(`/courses/${courseId}/lessons/${lesson.id}/basket`);
    } catch (err) {
      setError(err.message || "Unable to save lesson progress.");
    }
  }

  if (loading) {
    return (
      <main className="page-container course-detail-page">
        <p>Loading your course...</p>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="page-container course-detail-page">
        <Link to="/courses" className="course-back-link">
          ← Back to Courses
        </Link>
        <h1>Course unavailable</h1>
        <p>{error || "This course could not be found."}</p>
      </main>
    );
  }

  if (String(courseId) !== SPANISH_A1_COURSE.id) {
    return (
      <main className="page-container course-detail-page">
        <Link to="/courses" className="course-back-link">
          ← Back to Courses
        </Link>
        <h1>Course page coming soon</h1>
        <p>This course does not have a built-in lesson page yet.</p>
      </main>
    );
  }

  const totalLessons = SPANISH_A1_LESSONS.length;
  const completedCount = SPANISH_A1_LESSONS.filter(
    (item) => completedIds.includes(item.id)
  ).length;
  const progress = Math.round((completedCount / totalLessons) * 100);

  if (lessonId) {
    if (!lesson || lesson.courseId !== courseId) {
      return (
        <main className="page-container course-detail-page">
          <Link to={`/courses/${courseId}`} className="course-back-link">
            ← Back to Spanish A1
          </Link>
          <h1>Lesson not found</h1>
        </main>
      );
    }

    const isCompleted = completedIds.includes(lesson.id);

    return (
      <main className="page-container course-detail-page">
        <Link to={`/courses/${courseId}`} className="course-back-link">
          ← Back to Spanish A1
        </Link>

        <section className="course-lesson-panel">
          <p className="course-eyebrow">
            Spanish A1 · {lesson.durationMinutes} minutes
          </p>
          <h1>{lesson.title}</h1>

          <div className="course-progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>
          <p>{progress}% course completed</p>

          <section className="course-content-section">
            <h2>Lesson explanation</h2>
            <p>{lesson.explanation}</p>
          </section>

          <section className="course-content-section">
            <h2>Vocabulary</h2>
            <div className="course-vocabulary-list">
              {lesson.vocabulary.map((item) => (
                <article key={item.word}>
                  <strong>{item.word}</strong>
                  <span>{item.translation}</span>
                  <small>Pronunciation: {item.pronunciation}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="course-content-section">
            <h2>Pronunciation tips</h2>
            <ul>
              {lesson.pronunciation.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="course-content-section">
            <h2>Examples</h2>
            <div className="course-example-list">
              {lesson.examples.map((example, index) => (
                <article key={index}>
                  <strong>{example.spanish}</strong>
                  <span>{example.english}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="course-content-section course-practice">
            <h2>Quick practice</h2>
            <p>{lesson.practice.question}</p>

            <div className="course-practice-options">
              {lesson.practice.options.map((option, index) => (
                <button
                  type="button"
                  key={option}
                  className={
                    selectedAnswer === index ? "selected" : ""
                  }
                  onClick={() => {
                    setSelectedAnswer(index);
                    setPracticeChecked(false);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={selectedAnswer === null}
              onClick={() => setPracticeChecked(true)}
            >
              Check Answer
            </button>

            {practiceChecked && (
              <p className={
                selectedAnswer === lesson.practice.correctAnswer
                  ? "practice-correct"
                  : "practice-incorrect"
              }>
                {selectedAnswer === lesson.practice.correctAnswer
                  ? "Correct! " + lesson.practice.explanation
                  : "Not quite. Try again!"}
              </p>
            )}
          </section>

          <div className="course-action-buttons">
  <button
    type="button"
    className="course-complete-button"
    onClick={completeLesson}
    disabled={isCompleted}
  >
    {isCompleted ? "Lesson completed ✓" : "Complete Lesson & Start Basket Challenge"}
  </button>

  {isCompleted && (
    <Link
      to={`/courses/${courseId}/lessons/${lesson.id}/basket`}
      className="course-quiz-button"
    >
      Replay Basket Challenge →
    </Link>
  )}

  <Link
    to={`/quizzes?quiz=builtin-quiz-${lesson.id}`}
    className="course-quiz-button"
  >
    Take Lesson Quiz →
  </Link>

  <Link
    to="/aitutor"
    state={{ lesson, courseId }}
    className="course-quiz-button"
  >
    Ask Tutor about this Lesson →
  </Link>
</div>

          <div className="course-lesson-navigation">
            {(() => {
              const index = SPANISH_A1_LESSONS.findIndex(
                (item) => item.id === lesson.id
              );
              const nextLesson = SPANISH_A1_LESSONS[index + 1];

              return nextLesson ? (
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/courses/${courseId}/lessons/${nextLesson.id}`
                    )
                  }
                >
                  Next Lesson →
                </button>
              ) : (
                <Link to={`/courses/${courseId}`}>
                  Back to Course
                </Link>
              );
            })()}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-container course-detail-page">
      <Link to="/courses" className="course-back-link">
        ← Back to Courses
      </Link>

      <section className="course-detail-header">
        <p className="course-eyebrow">YOUR ENROLLED COURSE</p>
        <h1>{SPANISH_A1_COURSE.title}</h1>
        <p>{SPANISH_A1_COURSE.description}</p>

        <div className="course-overview-stats">
          <span>Spanish</span>
          <span>Level A1</span>
          <span>{totalLessons} lessons</span>
          <span>{completedCount}/{totalLessons} completed</span>
        </div>

        <div className="course-progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>
        <p>{progress}% completed</p>
      </section>

      <section className="course-units">
        <h2>Course content</h2>

        {SPANISH_A1_COURSE.units.map((unit, unitIndex) => {
          const unitLessons = unit.lessonIds
            .map((id) =>
              SPANISH_A1_LESSONS.find((item) => item.id === id)
            )
            .filter(Boolean);

          const unitCompleted = unitLessons.filter((item) =>
            completedIds.includes(item.id)
          ).length;

          return (
            <article className="course-unit-card" key={unit.id}>
              <div className="course-unit-heading">
                <div>
                  <p>UNIT {unitIndex + 1}</p>
                  <h3>{unit.title}</h3>
                  <span>{unit.description}</span>
                </div>
                <strong>
                  {unitCompleted}/{unitLessons.length}
                </strong>
              </div>

              <div className="course-unit-lessons">
                {unitLessons.map((item, index) => {
                  const done = completedIds.includes(item.id);

                  return (
                    <div className="course-unit-lesson" key={item.id}>
                      <div>
                        <span className="course-lesson-number">
                          {done ? "✓" : index + 1}
                        </span>
                        <div>
                          <strong>{item.title}</strong>
<small>{item.durationMinutes} minutes</small>

<span
  className={
    quizCompletedIds.includes(`builtin-quiz-${item.id}`)
      ? "course-quiz-status completed"
      : "course-quiz-status"
  }
>
  {quizCompletedIds.includes(`builtin-quiz-${item.id}`)
    ? `Quiz completed ✓ — ${
        quizScores[`builtin-quiz-${item.id}`]?.score ?? 0
      }/${
        quizScores[`builtin-quiz-${item.id}`]?.maxScore ?? 3
      }`
    : "Quiz not attempted"}
</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/courses/${courseId}/lessons/${item.id}`
                          )
                        }
                      >
                        {done ? "Review →" : "Start →"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default CourseDetail;
