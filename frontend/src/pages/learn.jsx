import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";

const lessons = [
  {
    id: 1,
    language: "French",
    title: "Basic Greetings",
    description: "Learn how to greet people in French.",
    words: [
      ["Bonjour", "Hello"],
      ["Bonsoir", "Good evening"],
      ["Merci", "Thank you"],
      ["Au revoir", "Goodbye"],
    ],
  },
  {
    id: 2,
    language: "Spanish",
    title: "Everyday Words",
    description: "Learn useful everyday Spanish vocabulary.",
    words: [
      ["Hola", "Hello"],
      ["Gracias", "Thank you"],
      ["Adiós", "Goodbye"],
      ["Por favor", "Please"],
    ],
  },
  {
    id: 3,
    language: "French",
    title: "Introducing Yourself",
    description: "Learn how to introduce yourself.",
    words: [
      ["Je m'appelle", "My name is"],
      ["Comment ça va ?", "How are you?"],
      ["Je vais bien", "I am fine"],
      ["Enchanté", "Nice to meet you"],
    ],
  },
];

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

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function Learn() {
  
  const [completed, setCompleted] = useState(() =>
    readStorage("langolearning_completed_lessons", [])
  );

  const [learned, setLearned] = useState(() =>
    readStorage("langolearning_learned_words", [])
  );

  const [cardIndex, setCardIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [gameMessage, setGameMessage] = useState("");

  const currentCard = vocabulary[cardIndex];
  const currentQuestion = gameQuestions[questionIndex];

 function completeLesson(id) {
  if (completed.includes(id)) return;

  const lesson = lessons.find((item) => item.id === id);

  api.updateProgress({
    type: "lesson_completed",
    lessonId: id,
    lessonTitle: lesson.title,
  });

  const updated = [...completed, id];
  setCompleted(updated);

  localStorage.setItem(
    "langolearning_completed_lessons",
    JSON.stringify(updated)
  );
}

 function markLearned(word) {
  if (learned.includes(word)) return;

  api.updateProgress({
    type: "word_learned",
    word,
  });

  const updated = [...learned, word];
  setLearned(updated);

  localStorage.setItem(
    "langolearning_learned_words",
    JSON.stringify(updated)
  );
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
                  onClick={() => completeLesson(lesson.id)}
                  disabled={isCompleted}
                >
                  {isCompleted ? "Completed ✓" : "Complete Lesson"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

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
