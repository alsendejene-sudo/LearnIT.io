import api from "../services/api.js";
import { lessons } from "../data/lessons.js";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const vocabulary = lessons.flatMap((lesson) =>
  lesson.words.map(([word, meaning]) => ({
    word,
    meaning,
    language: lesson.language,
  }))
);

const gameQuestions = [
  { word: "Bonjour", answer: "Hello", choices: ["Hello", "Goodbye", "Please"] },
  { word: "Gracias", answer: "Thank you", choices: ["Good morning", "Thank you", "Sorry"] },
  { word: "Au revoir", answer: "Goodbye", choices: ["Hello", "Goodbye", "Please"] },
  { word: "Hola", answer: "Hello", choices: ["Thank you", "Goodbye", "Hello"] },
  { word: "Merci", answer: "Thank you", choices: ["Thank you", "Good night", "Please"] },
];

function getStudentLearningState(user) {
  if (!user?.id || user.role?.toLowerCase() !== "student") {
    return { completed: [], learned: [] };
  }

  try {
    const records = api.getProgress(user.id);
    return {
      completed: [...new Set(
        records
          .filter((record) => record.type === "lesson_completed")
          .map((record) => Number(record.lessonId))
          .filter(Number.isFinite)
      )],
      learned: [...new Set(
        records
          .filter((record) => record.type === "word_learned")
          .map((record) => record.word)
          .filter(Boolean)
      )],
    };
  } catch {
    return { completed: [], learned: [] };
  }
}

function Learn() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedLessonId = Number(searchParams.get("lesson"));
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId);
  const lastRecordedLessonRef = useRef(null);

  const [completed, setCompleted] = useState(() =>
    getStudentLearningState(user).completed
  );

  const [learned, setLearned] = useState(() =>
    getStudentLearningState(user).learned
  );

  // Reload learning state whenever the signed-in account changes. Progress is
  // read from API records that include studentId, never from shared keys.
  useEffect(() => {
    const studentState = getStudentLearningState(user);
    setCompleted(studentState.completed);
    setLearned(studentState.learned);
  }, [user?.id]);

  // Record lesson access for direct dashboard links as well as lesson-list clicks.
  useEffect(() => {
    if (!selectedLesson || !user?.id || user.role?.toLowerCase() !== "student") {
      lastRecordedLessonRef.current = null;
      return;
    }

    const accessKey = `${user.id}:${selectedLesson.id}`;
    if (lastRecordedLessonRef.current === accessKey) return;

    try {
      api.updateProgress({
        type: "lesson_accessed",
        lessonId: selectedLesson.id,
        lessonTitle: selectedLesson.title,
        language: selectedLesson.language,
        description: selectedLesson.description,
      });
      lastRecordedLessonRef.current = accessKey;
    } catch (error) {
      console.error("Unable to record lesson access:", error);
    }
  }, [selectedLessonId, user?.id, user?.role]);

  const [cardIndex, setCardIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [gameMessage, setGameMessage] = useState("");

  const currentCard = vocabulary[cardIndex];
  const currentQuestion = gameQuestions[questionIndex];

 function openLesson(lesson) {
  setSearchParams({ lesson: String(lesson.id) });
 }

 function completeLesson(id) {
  if (completed.includes(id)) return;

  const lesson = lessons.find((item) => item.id === id);

  api.updateProgress({
    type: "lesson_completed",
    lessonId: id,
    lessonTitle: lesson.title,
  });

  setCompleted((current) => [...current, id]);
}

 function markLearned(word) {
  if (learned.includes(word)) return;

  api.updateProgress({
    type: "word_learned",
    word,
  });

  setLearned((current) => [...current, word]);
}

  function nextCard() {
    setCardIndex((current) => (current + 1) % vocabulary.length);
    setShowMeaning(false);
  }

  function answerQuestion(choice) {
    if (choice === currentQuestion.answer) {
      setScore((current) => current + 1);
      setGameMessage("Correct! Great work.");
    } else {
      setGameMessage(`Not quite! The answer is ${currentQuestion.answer}.`);
    }

    if (questionIndex === gameQuestions.length - 1) {
      setGameFinished(true);
    } else {
      setQuestionIndex((current) => current + 1);
    }
  }

  function restartGame() {
    setQuestionIndex(0);
    setScore(0);
    setGameFinished(false);
    setGameMessage("");
  }

  return (
    <main className="page-container learn-page">
      <h1>Learning Centre</h1>
      <p>Learn new words, complete lessons, and practise your skills.</p>

      <section className="learn-stats">
        <div>
          <h2>{completed.length}</h2>
          <p>Lessons completed</p>
        </div>
        <div>
          <h2>{learned.length}</h2>
          <p>Words learned</p>
        </div>
      </section>

      {selectedLesson && (
        <section className="learn-section lesson-detail-card" aria-labelledby="active-lesson-title">
          <button
            type="button"
            className="lesson-back-button"
            onClick={() => setSearchParams({})}
          >
            ← All lessons
          </button>
          <p className="lesson-language-label">{selectedLesson.language}</p>
          <h2 id="active-lesson-title">{selectedLesson.title}</h2>
          <p>{selectedLesson.description}</p>
          <h3>Lesson vocabulary</h3>
          <ul className="lesson-detail-words">
            {selectedLesson.words.map(([word, meaning]) => (
              <li key={word}>
                <strong>{word}</strong>
                <span>{meaning}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => completeLesson(selectedLesson.id)}
            disabled={completed.includes(selectedLesson.id)}
          >
            {completed.includes(selectedLesson.id) ? "Lesson completed ✓" : "Mark lesson as complete"}
          </button>
        </section>
      )}

      {!selectedLesson && (
        <section className="learn-section">
          <h2>Available Lessons</h2>
          <p>Choose a lesson and start learning.</p>

          <div className="lesson-grid">
            {lessons.map((lesson) => {
            const isCompleted = completed.includes(lesson.id);

            return (
              <article className="lesson-card" key={lesson.id}>
                <p>{lesson.language}</p>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>

                <ul>
                  {lesson.words.map(([word, meaning]) => (
                    <li key={word}>
                      <strong>{word}</strong> — {meaning}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openLesson(lesson)}
                >
                  {isCompleted ? "Review Lesson →" : "Start Lesson →"}
                </button>
              </article>
            );
            })}
          </div>
        </section>
      )}

      <section className="learn-section">
        <h2>Vocabulary Practice</h2>
        <p>Test yourself with these vocabulary flashcards.</p>

        <div className="vocabulary-card">
          <p>{currentCard.language}</p>
          <h2>{showMeaning ? currentCard.meaning : currentCard.word}</h2>

          <button
            type="button"
            onClick={() => setShowMeaning((current) => !current)}
          >
            {showMeaning ? "Show Word" : "Reveal Meaning"}
          </button>

          <button
            type="button"
            onClick={() => markLearned(currentCard.word)}
            disabled={learned.includes(currentCard.word)}
          >
            {learned.includes(currentCard.word) ? "Learned ✓" : "Mark as Learned"}
          </button>

          <button type="button" onClick={nextCard}>
            Next Word →
          </button>

          <p>
            Card {cardIndex + 1} of {vocabulary.length}
          </p>
        </div>
      </section>

      <section className="learn-section">
        <h2>Basket Challenge</h2>
        <p>
          Put the word in the correct basket by selecting its English meaning.
        </p>

        <div className="basket-game">
          {!gameFinished ? (
            <>
              <p>Question {questionIndex + 1} of {gameQuestions.length}</p>
              <h2>{currentQuestion.word}</h2>
              <p>Which basket is correct?</p>

              <div className="basket-choices">
                {currentQuestion.choices.map((choice) => (
                  <button
                    type="button"
                    key={choice}
                    onClick={() => answerQuestion(choice)}
                  >
                    🧺 {choice}
                  </button>
                ))}
              </div>

              <p>{gameMessage}</p>
            </>
          ) : (
            <>
              <h2>Challenge Complete!</h2>
              <p>
                Your score: {score} out of {gameQuestions.length}
              </p>
              <button type="button" onClick={restartGame}>
                Play Again
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Learn;
