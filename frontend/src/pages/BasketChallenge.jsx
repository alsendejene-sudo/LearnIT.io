import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { SPANISH_A1_COURSE, SPANISH_A1_LESSONS } from "../data/spanishA1.js";
import api from "../services/api.js";

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function getLessonWords(lesson) {
  const vocabulary = (lesson.vocabulary || [])
    .filter((item) => {
      const word = String(item.word || "").trim();
      const meaning = String(item.translation || "").trim();
      return word.length > 1 && meaning && !/^letter\b/i.test(meaning) && meaning.toLowerCase() !== word.toLowerCase();
    })
    .map((item) => ({ word: item.word, translation: item.translation, pronunciation: item.pronunciation || "" }));

  // Alphabet lessons use real example words (Amigo, Elefante, Isla, etc.)
  // rather than asking students to match a letter to itself.
  const source = vocabulary.length >= 3
    ? vocabulary
    : (lesson.examples || []).map((item) => ({
        word: item.spanish,
        translation: item.english,
        pronunciation: "",
      }));

  return source.filter((item) => item.word && item.translation);
}

function createRound(lesson) {
  const words = getLessonWords(lesson);
  return shuffle(words).map((item) => ({
    ...item,
    choices: shuffle([
      item.word,
      ...shuffle(words.filter((candidate) => candidate.word !== item.word))
        .slice(0, Math.min(3, words.length - 1))
        .map((candidate) => candidate.word),
    ]),
  }));
}

function BasketChallenge() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const lesson = SPANISH_A1_LESSONS.find((item) => item.id === lessonId);
  const [roundKey, setRoundKey] = useState(0);
  const questions = useMemo(() => lesson ? createRound(lesson) : [], [lesson, roundKey]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [draggedWord, setDraggedWord] = useState("");
  const [activeDrag, setActiveDrag] = useState(null);
  const dropZoneRef = useRef(null);
  const [feedback, setFeedback] = useState("");
  const [finished, setFinished] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [newCertificate, setNewCertificate] = useState(null);

  let enrolled = false;
  let enrolledCourse = null;
  if (user?.role?.toLowerCase() === "student") {
    try {
      enrolledCourse = api.getStudentCourses().find((course) => String(course.id) === String(courseId)) || null;
      enrolled = Boolean(enrolledCourse);
    } catch (error) {
      console.error("Unable to check course enrollment:", error);
    }
  }

  useEffect(() => {
    if (!activeDrag) return undefined;

    function moveCard(event) {
      if (event.pointerId !== activeDrag.pointerId) return;
      setActiveDrag((drag) => drag ? { ...drag, x: event.clientX, y: event.clientY } : drag);
    }

    function releaseCard(event) {
      if (event.pointerId !== activeDrag.pointerId) return;
      const bounds = dropZoneRef.current?.getBoundingClientRect();
      const insideBasket = bounds && event.clientX >= bounds.left && event.clientX <= bounds.right
        && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      const word = activeDrag.word;
      const moved = Math.hypot(event.clientX - activeDrag.startX, event.clientY - activeDrag.startY) > 8;
      setActiveDrag(null);
      if (insideBasket || !moved) submitWord(word);
    }

    window.addEventListener("pointermove", moveCard);
    window.addEventListener("pointerup", releaseCard);
    window.addEventListener("pointercancel", releaseCard);
    return () => {
      window.removeEventListener("pointermove", moveCard);
      window.removeEventListener("pointerup", releaseCard);
      window.removeEventListener("pointercancel", releaseCard);
    };
  }, [activeDrag]);

  const current = questions[questionIndex];
  const progress = questions.length ? Math.round((questionIndex / questions.length) * 100) : 0;

  function submitWord(word) {
    if (!current || feedback || finished) return;
    setDraggedWord(word);
    if (word === current.word) {
      setScore((value) => value + 1);
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
    }
  }

  function nextQuestion() {
    if (questionIndex === questions.length - 1) {
      const finalScore = score;
      try {
        api.updateProgress({
          type: "basket_game_completed",
          courseId: SPANISH_A1_COURSE.id,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          title: `${lesson.title} — Basket Challenge`,
          score: finalScore,
          maxScore: questions.length,
          percentage: Math.round((finalScore / questions.length) * 100),
        });
        setSaveError("");
      } catch (error) {
        setSaveError(error.message || "Your score could not be saved.");
      }
      if (enrolledCourse) {
        try {
          const award = api.awardCertificate(enrolledCourse);
          if (award.created) setNewCertificate(award.certificate);
        } catch (error) {
          console.error("Unable to issue course certificate:", error);
        }
      }
      setFinished(true);
      return;
    }
    setQuestionIndex((value) => value + 1);
    setDraggedWord("");
    setActiveDrag(null);
    setFeedback("");
  }

  function restart() {
    setRoundKey((value) => value + 1);
    setQuestionIndex(0);
    setScore(0);
    setDraggedWord("");
    setActiveDrag(null);
    setFeedback("");
    setFinished(false);
    setSaveError("");
  }

  if (!enrolled || !lesson || String(courseId) !== SPANISH_A1_COURSE.id) {
    return (
      <main className="page-container basket-page">
        <Link to="/dashboard" className="course-back-link">← Back to Dashboard</Link>
        <section className="basket-panel">
          <h1>Basket Challenge unavailable</h1>
          <p>Open this activity from a lesson in your enrolled Spanish A1 course.</p>
          <Link className="basket-primary-link" to="/courses">Go to My Courses →</Link>
        </section>
      </main>
    );
  }

  if (!questions.length) {
    return <main className="page-container basket-page"><p>This lesson does not have enough vocabulary for a challenge yet.</p></main>;
  }

  return (
    <main className="page-container basket-page">
      <Link to={`/courses/${courseId}/lessons/${lessonId}`} className="course-back-link">← Back to Lesson</Link>
      <header className="basket-page-header">
        <p className="course-eyebrow">SPANISH A1 · LESSON ACTIVITY</p>
        <h1>Basket Challenge</h1>
        <p>Drag the Spanish word that matches the English meaning into the basket.</p>
        <h2 className="basket-lesson-title">{lesson.title}</h2>
      </header>

      <section className="basket-panel" aria-live="polite">
        {!finished ? (
          <>
            <div className="basket-game-meta">
              <span>Word {questionIndex + 1} of {questions.length}</span>
              <strong>Score: {score}</strong>
            </div>
            <div className="basket-progress-track" aria-label={`${progress}% complete`}><div style={{ width: `${progress}%` }} /></div>
            <p className="basket-prompt-label">Find the Spanish word for:</p>
            <h2 className="basket-spanish-word basket-meaning-prompt">{current.translation}</h2>
            <div className="basket-drag-layout">
              <div className="basket-word-tray">
                <p>Drag a word from here</p>
                <div className="basket-word-options">
                  {current.choices.map((word) => (
                    <button
                      type="button"
                      key={word}
                      className={`basket-word-card${draggedWord === word ? " selected" : ""}${activeDrag?.word === word ? " is-lifted" : ""}${feedback && word === current.word ? " correct" : ""}${feedback === "incorrect" && draggedWord === word ? " incorrect" : ""}`}
                      onPointerDown={(event) => {
                        if (feedback || event.button !== 0) return;
                        event.preventDefault();
                        setActiveDrag({ word, pointerId: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
                      }}
                      disabled={Boolean(feedback)}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
              <div
                ref={dropZoneRef}
                className={`basket-drop-zone${activeDrag ? " is-target" : ""}${feedback ? ` ${feedback}` : ""}`}
                role="region"
                aria-label="Drop the matching Spanish word into this basket"
              >
                <span className="basket-drop-icon" aria-hidden="true">🧺</span>
                <strong>{feedback ? draggedWord : "Drop the correct word here"}</strong>
                <small>{feedback ? (feedback === "correct" ? "That's a match!" : "That word doesn't match.") : "Or tap a word above"}</small>
              </div>
            </div>
            {feedback && (
              <div className={`basket-feedback ${feedback === "correct" ? "correct-text" : "incorrect-text"}`}>
                {feedback === "correct" ? "Correct! Great match." : `Not quite. ${current.translation} is “${current.word}”.`}
                <button type="button" className="basket-next-button" onClick={nextQuestion}>
                  {questionIndex === questions.length - 1 ? "See Results →" : "Next Word →"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className={`basket-results${newCertificate ? " certificate-celebration" : ""}`}>
            {newCertificate ? (
              <>
                <div className="certificate-confetti" aria-hidden="true">
                  {Array.from({ length: 18 }, (_, index) => <span key={index} />)}
                </div>
                <p className="course-eyebrow">A MILESTONE WORTH CELEBRATING</p>
                <div className="certificate-reveal-mark" aria-hidden="true">🏅</div>
                <h2>Course completed!</h2>
                <p className="certificate-celebration-copy">
                  Congratulations, {newCertificate.studentName}! You've earned your certificate for
                  {" "}<strong>{newCertificate.courseName}</strong>.
                </p>
                <div className="certificate-mini-preview">
                  <span>LANGOLEARNING</span>
                  <strong>Certificate of Completion</strong>
                  <small>{newCertificate.courseName}</small>
                  <b>{newCertificate.studentName}</b>
                </div>
                <div className="certificate-actions">
                  <Link className="basket-next-button" to="/certificates">View Certificate →</Link>
                  <Link className="basket-secondary-link" to="/dashboard">Return to Dashboard</Link>
                </div>
              </>
            ) : (
              <>
            <p className="course-eyebrow">LESSON CHALLENGE COMPLETE</p>
            <h2>Well played!</h2>
            <p className="basket-final-score">{score} / {questions.length}</p>
            <p>You got {Math.round((score / questions.length) * 100)}% correct.</p>
            {saveError && <p className="basket-save-error" role="alert">{saveError}</p>}
            <button type="button" className="basket-next-button" onClick={restart}>Play Again</button>
            <Link to={`/courses/${courseId}/lessons/${lessonId}`} className="basket-secondary-link">Return to Lesson →</Link>
              </>
            )}
          </div>
        )}
        {activeDrag && (
          <div
            className="basket-floating-card"
            style={{ left: activeDrag.x, top: activeDrag.y }}
            aria-hidden="true"
          >
            {activeDrag.word}
          </div>
        )}
      </section>
    </main>
  );
}

export default BasketChallenge;
