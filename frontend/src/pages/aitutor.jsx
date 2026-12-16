
import { useState } from "react";
import "../styles/aitutor.css";

const suggestions = [
  "Teach me basic French greetings",
  "What does hola mean?",
  "How do I say thank you in Spanish?",
  "Give me a vocabulary challenge",
];

function getTutorReply(message) {
  const text = message.toLowerCase();

  if (text.includes("bonjour")) {
    return "Bonjour means 'Hello' or 'Good morning' in French. You can use it when greeting someone during the day.\n\nExample: Bonjour, comment ça va ? — Hello, how are you?";
  }

  if (text.includes("hola")) {
    return "Hola means 'Hello' in Spanish.\n\nExample: ¡Hola! ¿Cómo estás? — Hello! How are you?";
  }

  if (text.includes("gracias")) {
    return "Gracias means 'Thank you' in Spanish.\n\nExample: ¡Muchas gracias! — Thank you very much!";
  }

  if (text.includes("merci")) {
    return "Merci means 'Thank you' in French.\n\nExample: Merci beaucoup! — Thank you very much!";
  }

  if (text.includes("thank you")) {
    return "Here are two ways to say 'Thank you':\n\n🇫🇷 French: Merci\n🇪🇸 Spanish: Gracias\n\nTry using one in a sentence!";
  }

  if (text.includes("greeting") || text.includes("hello")) {
    return "Let's learn some greetings!\n\n🇫🇷 French:\n• Bonjour — Hello\n• Bonsoir — Good evening\n• Salut — Hi\n\n🇪🇸 Spanish:\n• Hola — Hello\n• Buenos días — Good morning\n• Buenas noches — Good evening or good night";
  }

  if (text.includes("vocabulary") || text.includes("challenge")) {
    return "Here's your vocabulary challenge!\n\nWhat does 'Merci' mean in English?\n\nA) Goodbye\nB) Thank you\nC) Please\n\nType your answer and I'll check it!";
  }

  if (
    text.includes("b") &&
    (text.includes("thank") || text.includes("answer"))
  ) {
    return "Correct! 🎉 Merci means 'Thank you' in French.";
  }

  if (text.includes("amharic")) {
    return "Let's practise Amharic!\n\n• Selam (ሰላም) — Hello / Peace\n• Ameseginalehu (አመሰግናለሁ) — Thank you\n• Dehna neh? (ደህና ነህ?) — How are you? (to a male)\n\nTry using one of these!";
  }

  if (text.includes("spanish")) {
    return "Let's practise Spanish!\n\n• Hola — Hello\n• Gracias — Thank you\n• Por favor — Please\n• Adiós — Goodbye\n\nWhich word would you like to practise?";
  }

  if (text.includes("french")) {
    return "Let's practise French!\n\n• Bonjour — Hello\n• Merci — Thank you\n• S'il vous plaît — Please\n• Au revoir — Goodbye\n\nTry writing a sentence using one of these words!";
  }

  if (
    text.includes("help") ||
    text.includes("what can you do")
  ) {
    return "I'm your Langolearning practice tutor!\n\nI can help you with:\n• French vocabulary\n• Spanish vocabulary\n• Basic Amharic phrases\n• Simple translations\n• Vocabulary challenges\n\nChoose a suggested question or ask me something!";
  }

  return "Good question! I'm still learning how to help with more topics.\n\nFor now, try asking me about French, Spanish, Amharic, greetings, translations, or vocabulary challenges.";
}

function AITutor() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your Langolearning Tutor. 🌍\n\nI can help you practise vocabulary, learn translations, and explore new languages.\n\nWhat would you like to learn today?",
    },
  ]);

  const [input, setInput] = useState("");

  function sendMessage(message = input) {
    const trimmed = message.trim();

    if (!trimmed) return;

    const userMessage = {
      role: "user",
      text: trimmed,
    };

    const tutorMessage = {
      role: "assistant",
      text: getTutorReply(trimmed),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      tutorMessage,
    ]);

    setInput("");
  }

  function resetChat() {
    setMessages([
      {
        role: "assistant",
        text: "Chat restarted! What language would you like to practise?",
      },
    ]);
  }

  return (
    <main className="page-container tutor-page">
      <div className="tutor-heading">
        <div>
          <p className="tutor-eyebrow">YOUR LANGUAGE COMPANION</p>
          <h1>Langolearning AI Tutor</h1>
          <p>Practise languages and build your confidence.</p>
        </div>

        <button
          type="button"
          className="tutor-reset"
          onClick={resetChat}
        >
          New Chat
        </button>
      </div>

      <section className="tutor-chat">
        <div className="tutor-chat-header">
          <div className="tutor-avatar">🌍</div>
          <div>
            <h2>Language Tutor</h2>
            <p>Practice assistant</p>
          </div>
          <span className="tutor-status">Available</span>
        </div>

        <div className="tutor-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`tutor-message ${message.role}`}
            >
              <span className="message-label">
                {message.role === "assistant" ? "Tutor" : "You"}
              </span>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <div className="tutor-suggestions">
          <p>TRY ASKING</p>

          <div className="suggestion-list">
            {suggestions.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <form
          className="tutor-input-area"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask your language tutor..."
            aria-label="Message your tutor"
          />

          <button type="submit" disabled={!input.trim()}>
            Send →
          </button>
        </form>
      </section>

      <p className="tutor-disclaimer">
        This is a demonstration tutor using predefined responses.
        Its answers are limited to the topics built into the prototype.
      </p>
    </main>
  );
}

export default AITutor;
