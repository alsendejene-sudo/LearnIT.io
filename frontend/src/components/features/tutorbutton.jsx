
import { useState } from "react";
import "./tutorbutton.css";

function getTutorReply(message) {
  const text = message.toLowerCase();

  if (text.includes("bonjour")) {
    return "Bonjour means Hello or Good morning in French. 🇫🇷";
  }

  if (text.includes("hola")) {
    return "Hola means Hello in Spanish. 🇪🇸";
  }

  if (text.includes("gracias")) {
    return "Gracias means Thank you in Spanish.";
  }

  if (text.includes("merci")) {
    return "Merci means Thank you in French.";
  }

  if (text.includes("thank you")) {
    return "Here are two ways to say thank you:\n🇫🇷 French: Merci\n🇪🇸 Spanish: Gracias";
  }

  if (text.includes("greeting") || text.includes("hello")) {
    return "Here are some greetings:\n\n🇫🇷 Bonjour — Hello\n🇫🇷 Bonsoir — Good evening\n🇪🇸 Hola — Hello\n🇪🇸 Buenos días — Good morning";
  }

  if (text.includes("amharic")) {
    return "Let's practise Amharic!\n\nሰላም (Selam) — Hello\nአመሰግናለሁ (Ameseginalehu) — Thank you";
  }

  if (text.includes("french")) {
    return "Let's practise French!\n\nBonjour — Hello\nMerci — Thank you\nAu revoir — Goodbye\nS'il vous plaît — Please";
  }

  if (text.includes("spanish")) {
    return "Let's practise Spanish!\n\nHola — Hello\nGracias — Thank you\nAdiós — Goodbye\nPor favor — Please";
  }

  if (text.includes("help")) {
    return "I can help you practise French, Spanish and Amharic, learn vocabulary, and understand simple translations. What would you like to learn?";
  }

  return "I'm your Langolearning practice assistant! Try asking me about French, Spanish, Amharic, greetings or translations.";
}

function TutorButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi there! 🌍 What language are we learning today?",
    },
  ]);

  function sendMessage(event) {
    event.preventDefault();

    const message = input.trim();
    if (!message) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: message },
      { role: "assistant", text: getTutorReply(message) },
    ]);

    setInput("");
  }

  function resetChat() {
    setMessages([
      {
        role: "assistant",
        text: "Fresh start! What would you like to practise?",
      },
    ]);
  }

  return (
    <div className="tutor-widget">
      {isOpen && (
        <section className="tutor-panel">
          <header className="tutor-panel-header">
            <div className="tutor-panel-avatar">🌍</div>

            <div className="tutor-panel-title">
              <strong>Language Buddy</strong>
              <span>Your learning assistant</span>
            </div>

            <button
              type="button"
              className="tutor-reset"
              onClick={resetChat}
              title="Reset conversation"
            >
              ↻
            </button>

            <button
              type="button"
              className="tutor-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close tutor"
            >
              ×
            </button>
          </header>

          <div className="tutor-panel-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`tutor-bubble ${message.role}`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="tutor-quick-prompts">
            <button
              type="button"
              onClick={() => setInput("Teach me French greetings")}
            >
              French greetings
            </button>

            <button
              type="button"
              onClick={() => setInput("Teach me Spanish")}
            >
              Spanish practice
            </button>
          </div>

          <form className="tutor-panel-form" onSubmit={sendMessage}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me something..."
              aria-label="Message your language tutor"
            />

            <button type="submit" disabled={!input.trim()}>
              ↑
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`tutor-floating-button ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close language tutor" : "Open language tutor"}
        aria-expanded={isOpen}
      >
        <span>{isOpen ? "×" : "💬"}</span>
        {!isOpen && <span className="tutor-button-label">Need help?</span>}
      </button>
    </div>
  );
}

export default TutorButton;
