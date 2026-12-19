import { useState } from "react";
import { getTutorReply, getTutorWelcome } from "../../services/ai.service.js";
import "./tutorbutton.css";

function TutorButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState(() => [
    { role: "assistant", text: getTutorWelcome() },
  ]);

  function sendMessage(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || isThinking) return;

    setMessages((previous) => [...previous, { role: "user", text: message }]);
    setInput("");
    setIsThinking(true);
    window.setTimeout(() => {
      setMessages((previous) => [...previous, { role: "assistant", text: getTutorReply(message) }]);
      setIsThinking(false);
    }, 350);
  }

  function resetChat() {
    setMessages([{ role: "assistant", text: getTutorWelcome() }]);
    setInput("");
    setIsThinking(false);
  }

  return (
    <div className="tutor-widget">
      {isOpen && (
        <section className="tutor-panel" aria-label="Language tutor chat">
          <header className="tutor-panel-header">
            <div className="tutor-panel-avatar">🌍</div>
            <div className="tutor-panel-title">
              <strong>Spanish A1 Tutor</strong>
              <span>Frontend demo assistant</span>
            </div>
            <button type="button" className="tutor-reset" onClick={resetChat} title="Reset conversation" aria-label="Start a new tutor chat">↻</button>
            <button type="button" className="tutor-close" onClick={() => setIsOpen(false)} aria-label="Close tutor">×</button>
          </header>

          <div className="tutor-panel-messages" aria-live="polite" aria-busy={isThinking}>
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`tutor-bubble ${message.role}`}>
                <span className="tutor-bubble-label">{message.role === "assistant" ? "Tutor" : "You"}</span>
                {message.text}
              </div>
            ))}
            {isThinking && <div className="tutor-thinking" role="status">Tutor is preparing a response…</div>}
          </div>

          <div className="tutor-quick-prompts">
            <button type="button" disabled={isThinking} onClick={() => setInput("Teach me Spanish greetings")}>Spanish greetings</button>
            <button type="button" disabled={isThinking} onClick={() => setInput("Give me a practice question")}>Practice question</button>
          </div>

          <form className="tutor-panel-form" onSubmit={sendMessage}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Spanish…" aria-label="Message your language tutor" />
            <button type="submit" disabled={!input.trim() || isThinking} aria-label="Send message">↑</button>
          </form>
        </section>
      )}

      <button type="button" className={`tutor-floating-button ${isOpen ? "is-open" : ""}`} onClick={() => setIsOpen((current) => !current)} aria-label={isOpen ? "Close language tutor" : "Open language tutor"} aria-expanded={isOpen}>
        <span>{isOpen ? "×" : "💬"}</span>
        {!isOpen && <span className="tutor-button-label">Need help?</span>}
      </button>
    </div>
  );
}

export default TutorButton;
