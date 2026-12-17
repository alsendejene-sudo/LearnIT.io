import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

function getQuestionText(question, index) {
  return question.question || question.prompt || question.text || `Question ${index + 1}`;
}

function getOptions(question) {
  const options = question.options || question.choices || question.answers || [];
  return Array.isArray(options)
    ? options.map((option) => {
        if (option && typeof option === "object") {
          return String(option.text ?? option.label ?? option.value ?? option.id ?? "");
        }
        return String(option);
      })
    : [];
}

function formatDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString();
}

function QuizReview({ attempt, onClose }) {
  const responses = Array.isArray(attempt.responses) ? attempt.responses : [];

  return (
    <section className="quiz-panel" aria-labelledby="quiz-review-title">
      <div className="quiz-panel-heading">
        <div>
          <p className="dashboard-eyebrow">PREVIOUS ATTEMPT</p>
          <h2 id="quiz-review-title">{attempt.title || "Quiz review"}</h2>
          <p>{formatDate(attempt.createdAt)}</p>
        </div>
        <button className="quiz-secondary-button" type="button" onClick={onClose}>Back to quizzes</button>
      </div>
      <div className="quiz-result-summary">
        <strong>{attempt.score}/{attempt.maxScore}</strong>
        <span>{attempt.percentage ?? Math.round((attempt.score / attempt.maxScore) * 100)}% score</span>
      </div>
      <div className="quiz-review-list">
        {responses.map((response, index) => (
          <article className="quiz-review-question" key={`${attempt.id}-${index}`}>
            <h3>{index + 1}. {response.question}</h3>
            <p className={response.isCorrect ? "quiz-answer-correct" : "quiz-answer-incorrect"}>
              Your answer: {response.selectedAnswer}
            </p>
            {!response.isCorrect && <p>Correct answer: {response.correctAnswer}</p>}
            {response.explanation && <p className="quiz-explanation">{response.explanation}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function QuizAttempt({ quiz, onSubmitted, onCancel }) {
  const questions = Array.isArray(quiz.questions) ? quiz.questions : [];
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const currentQuestion = questions[currentIndex];
  const options = currentQuestion ? getOptions(currentQuestion) : [];
  const answeredCount = Object.keys(answers).length;

  function chooseAnswer(optionIndex) {
    setAnswers((current) => ({ ...current, [currentIndex]: optionIndex }));
  }

  function submitQuiz() {
    setSubmitting(true);
    setError("");
    try {
      const attempt = api.submitQuizAttempt(quiz.id, answers);
      onSubmitted(attempt);
    } catch (submitError) {
      setError(submitError.message || "We couldn't submit your quiz.");
    } finally {
      setSubmitting(false);
    }
  }

  if (questions.length === 0) {
    return (
      <section className="quiz-panel">
        <h2>{quiz.title || quiz.name || "Quiz"}</h2>
        <p>This quiz does not have any questions yet. Please check back later.</p>
        <button className="quiz-secondary-button" type="button" onClick={onCancel}>Back to quizzes</button>
      </section>
    );
  }

  return (
    <section className="quiz-panel" aria-labelledby="active-quiz-title">
      <div className="quiz-panel-heading">
        <div>
          <p className="dashboard-eyebrow">{quiz.courseTitle || "YOUR COURSE"}</p>
          <h2 id="active-quiz-title">{quiz.title || quiz.name || "Quiz"}</h2>
        </div>
        <button className="quiz-secondary-button" type="button" onClick={onCancel}>Exit quiz</button>
      </div>

      <div className="quiz-question-progress">
        <span>Question {currentIndex + 1} of {questions.length}</span>
        <span>{answeredCount} answered</span>
      </div>
      <div className="quiz-progress-track" role="progressbar" aria-label="Quiz question progress" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={currentIndex + 1}>
        <span style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="quiz-question-block">
        <h3>{getQuestionText(currentQuestion, currentIndex)}</h3>
        <div className="quiz-options-list">
          {options.map((option, index) => (
            <button
              className={`quiz-option ${answers[currentIndex] === index ? "is-selected" : ""}`}
              type="button"
              key={`${currentIndex}-${index}`}
              aria-pressed={answers[currentIndex] === index}
              onClick={() => chooseAnswer(index)}
            >
              <span className="quiz-option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>
          ))}
        </div>
      </div>

      {error && <p className="quiz-feedback quiz-error" role="alert">{error}</p>}

      <div className="quiz-navigation">
        <button
          className="quiz-secondary-button"
          type="button"
          onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
          disabled={currentIndex === 0 || submitting}
        >Previous</button>
        {currentIndex < questions.length - 1 ? (
          <button
            className="quiz-primary-button"
            type="button"
            onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))}
            disabled={answers[currentIndex] === undefined}
          >Next question →</button>
        ) : (
          <button
            className="quiz-primary-button"
            type="button"
            onClick={submitQuiz}
            disabled={answeredCount !== questions.length || submitting}
          >{submitting ? "Submitting…" : "Submit quiz"}</button>
        )}
      </div>
      {answeredCount !== questions.length && currentIndex === questions.length - 1 && (
        <p className="quiz-hint">Answer all {questions.length} questions to submit your quiz.</p>
      )}
    </section>
  );
}

function QuizResult({ attempt, onReview, onBack }) {
  const percentage = attempt.percentage ?? Math.round((attempt.score / attempt.maxScore) * 100);
  const message = percentage >= 80
    ? "Excellent work! You've understood this material well."
    : percentage >= 60
      ? "Good effort! Review the questions you missed to strengthen your skills."
      : "Keep practising. Reviewing the answers will help you improve.";

  return (
    <section className="quiz-panel quiz-result-panel" aria-labelledby="quiz-result-title">
      <p className="dashboard-eyebrow">QUIZ COMPLETED</p>
      <h2 id="quiz-result-title">{attempt.title || "Your results"}</h2>
      <div className="quiz-score-ring">
        <strong>{percentage}%</strong>
        <span>{attempt.score} out of {attempt.maxScore} correct</span>
      </div>
      <p>{message}</p>
      <div className="quiz-result-actions">
        <button className="quiz-primary-button" type="button" onClick={onReview}>Review answers</button>
        <button className="quiz-secondary-button" type="button" onClick={onBack}>Back to quizzes</button>
      </div>
    </section>
  );
}

function Quizzes() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedQuizId = searchParams.get("quiz");
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [latestAttempt, setLatestAttempt] = useState(null);
  const [reviewAttempt, setReviewAttempt] = useState(null);

  const loadQuizData = useCallback(() => {
    setLoading(true);
    setError("");
    try {
      if (user?.role?.toLowerCase() !== "student") {
        setQuizzes([]);
        setAttempts([]);
        setError("The Quiz Centre is available to student accounts.");
        return;
      }
      setQuizzes(api.getAvailableQuizzes());
      setAttempts(api.getStudentQuizAttempts());
    } catch (loadError) {
      setError(loadError.message || "Unable to load quizzes right now.");
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.role]);

  useEffect(() => {
    loadQuizData();
  }, [loadQuizData]);

  useEffect(() => {
    if (!requestedQuizId || loading || user?.role?.toLowerCase() !== "student") return;
    try {
      setActiveQuiz(api.getQuizForStudent(requestedQuizId));
      setLatestAttempt(null);
      setReviewAttempt(null);
    } catch (loadError) {
      setError(loadError.message || "This quiz is unavailable.");
      setSearchParams({}, { replace: true });
    }
  }, [requestedQuizId, loading, user?.id, user?.role, setSearchParams]);

  const attemptsByQuiz = useMemo(() => {
    const map = new Map();
    attempts.forEach((attempt) => {
      const key = String(attempt.quizId);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(attempt);
    });
    return map;
  }, [attempts]);

  function startQuiz(quiz) {
    setActiveQuiz(quiz);
    setLatestAttempt(null);
    setReviewAttempt(null);
    setSearchParams({ quiz: String(quiz.id) });
  }

  function exitQuiz() {
    setActiveQuiz(null);
    setLatestAttempt(null);
    setReviewAttempt(null);
    setSearchParams({});
  }

  function handleSubmitted(attempt) {
    setActiveQuiz(null);
    setLatestAttempt(attempt);
    setAttempts((current) => [attempt, ...current]);
  }

  function reviewLatest() {
    setReviewAttempt(latestAttempt);
    setLatestAttempt(null);
    setSearchParams({});
  }

  return (
    <main className="quizzes-page">
      <header className="quizzes-page-header">
        <div>
          <p className="dashboard-eyebrow">CHECK YOUR PROGRESS</p>
          <h1>Quiz Centre</h1>
          <p>Test what you've learned and review your previous attempts.</p>
        </div>
        <Link className="courses-back-link" to="/dashboard">← Back to Dashboard</Link>
      </header>

      {error && <p className="quiz-feedback quiz-error" role="alert">{error}</p>}
      {loading ? (
        <div className="quiz-panel">Loading your quizzes…</div>
      ) : reviewAttempt ? (
        <QuizReview attempt={reviewAttempt} onClose={() => setReviewAttempt(null)} />
      ) : latestAttempt ? (
        <QuizResult attempt={latestAttempt} onReview={reviewLatest} onBack={exitQuiz} />
      ) : activeQuiz ? (
        <QuizAttempt quiz={activeQuiz} onSubmitted={handleSubmitted} onCancel={exitQuiz} />
      ) : (
        <>
          <section className="quiz-section" aria-labelledby="available-quizzes-title">
            <div className="quiz-section-heading">
              <div>
                <p className="dashboard-eyebrow">READY WHEN YOU ARE</p>
                <h2 id="available-quizzes-title">Available Quizzes</h2>
              </div>
              <span>{quizzes.length} available</span>
            </div>
            {quizzes.length ? (
              <div className="quiz-card-grid">
                {quizzes.map((quiz) => {
                  const quizAttempts = attemptsByQuiz.get(String(quiz.id)) || [];
                  const questionCount = Array.isArray(quiz.questions) ? quiz.questions.length : 0;
                  return (
                    <article className="quiz-card dashboard-card" key={quiz.id}>
                      <div className="quiz-card-topline">
                        <span>{quiz.courseTitle}</span>
                        <span>{quiz.difficulty || quiz.level || "Practice"}</span>
                      </div>
                      <h3>{quiz.title || quiz.name || "Untitled quiz"}</h3>
                      <p>{quiz.description || "Check your understanding of this course."}</p>
                      <div className="quiz-card-meta">
                        <span>{questionCount} {questionCount === 1 ? "question" : "questions"}</span>
                        <span>{quizAttempts.length ? `${quizAttempts.length} attempt${quizAttempts.length === 1 ? "" : "s"}` : "Not attempted"}</span>
                      </div>
                      <button className="quiz-primary-button" type="button" onClick={() => startQuiz(quiz)}>
                        {quizAttempts.length ? "Try again →" : "Start quiz →"}
                      </button>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="quiz-empty-state dashboard-card">
                <h3>No quizzes available yet.</h3>
                <p>Enroll in a published course to see its quizzes here. If you're already enrolled, your teacher may not have published a quiz for that course yet.</p>
                <Link to="/courses">Explore courses →</Link>
              </div>
            )}
          </section>

          <section className="quiz-section" aria-labelledby="quiz-history-title">
            <div className="quiz-section-heading">
              <div>
                <p className="dashboard-eyebrow">YOUR LEARNING HISTORY</p>
                <h2 id="quiz-history-title">Previous Attempts</h2>
              </div>
              <span>{attempts.length} completed</span>
            </div>
            {attempts.length ? (
              <div className="quiz-history-list">
                {attempts.map((attempt) => (
                  <article className="quiz-history-item dashboard-card" key={attempt.id}>
                    <div>
                      <h3>{attempt.title || "Quiz"}</h3>
                      <p>{formatDate(attempt.createdAt)}</p>
                    </div>
                    <strong>{attempt.score}/{attempt.maxScore} · {attempt.percentage ?? Math.round((attempt.score / attempt.maxScore) * 100)}%</strong>
                    <button className="quiz-secondary-button" type="button" onClick={() => setReviewAttempt(attempt)}>Review</button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="quiz-empty-state dashboard-card">
                <p>Your completed quiz attempts will appear here.</p>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Quizzes;
