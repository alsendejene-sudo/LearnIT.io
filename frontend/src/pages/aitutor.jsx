import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getTutorReply, getTutorWelcome } from "../services/ai.service.js";
import "../styles/aitutor.css";

const suggestions = [
  "Teach me Spanish greetings",
  "What does hola mean?",
  "How do I say thank you?",
  "Give me a vocabulary practice question",
];

function AITutor() {
  const location = useLocation();
  const lesson = location.state?.lesson || null;
  const courseId = location.state?.courseId || null;
  const returnToLesson = lesson && courseId
    ? `/courses/${courseId}/lessons/${lesson.id}`
    : null;
  const [messages, setMessages] = useState(() => [
    { role: "assistant", text: getTutorWelcome(lesson) },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  function sendMessage(message = input) {
    const trimmed = message.trim();
    if (!trimmed || isThinking) return;

    setMessages((previous) => [...previous, { role: "user", text: trimmed }]);
    setInput("");
    setIsThinking(true);

    // A short local delay gives the demo a natural response state.
    window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: getTutorReply(trimmed, { lesson }) },
      ]);
      setIsThinking(false);
    }, 350);
  }

  function resetChat() {
    setMessages([{ role: "assistant", text: getTutorWelcome(lesson) }]);
    setInput("");
    setIsThinking(false);
  }

  return (
    <main className="page-container tutor-page">
      <div className="tutor-heading">
        <div>
          <p className="tutor-eyebrow">YOUR LANGUAGE COMPANION</p>
          <h1>Langolearning Tutor</h1>
          <p>Build confidence with Spanish A1 practice and explanations.</p>
        </div>
        <div className="tutor-heading-actions">
          <Link to="/dashboard" className="tutor-back-dashboard">
            ← Back to Dashboard
          </Link>
          {returnToLesson && (
            <Link to={returnToLesson} className="tutor-back-course">
              ← Back to Course
            </Link>
          )}
          <button type="button" className="tutor-reset" onClick={resetChat}>New Chat</button>
        </div>
      </div>

      <section className="tutor-chat">
        <div className="tutor-chat-header">
          <div className="tutor-avatar">🌍</div>
          <div>
            <h2>Spanish A1 Tutor</h2>
            <p>{lesson ? `Lesson: ${lesson.title}` : "Frontend practice assistant"}</p>
          </div>
          <span className="tutor-status">Demo mode</span>
        </div>

        <div className="tutor-messages" aria-live="polite" aria-busy={isThinking}>
          {messages.map((message, index) => (
            <div key={`${index}-${message.role}`} className={`tutor-message ${message.role}`}>
              <span className="message-label">{message.role === "assistant" ? "Tutor" : "You"}</span>
              <p>{message.text}</p>
            </div>
          ))}
          {isThinking && <div className="tutor-thinking" role="status">Tutor is preparing a response…</div>}
        </div>

        <div className="tutor-suggestions">
          <p>TRY ASKING</p>
          <div className="suggestion-list">
            {suggestions.map((suggestion) => (
              <button type="button" key={suggestion} disabled={isThinking} onClick={() => sendMessage(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <form className="tutor-input-area" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
          <input type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Spanish A1…" aria-label="Message your tutor" />
          <button type="submit" disabled={!input.trim() || isThinking}>Send →</button>
        </form>
      </section>

      <p className="tutor-disclaimer">
        Frontend demo: responses use prepared Spanish A1 course content. Live AI answers will be connected securely during backend development.
      </p>
    </main>
  );
}

export default AITutor;
