import { SPANISH_A1_LESSONS } from "../data/spanishA1.js";

const normalise = (value = "") =>
  String(value).toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const findVocabulary = (message, lesson) => {
  const text = normalise(message);
  const lessons = lesson ? [lesson] : SPANISH_A1_LESSONS;
  const vocabulary = lessons.flatMap((item) => item.vocabulary || []);
  return vocabulary.find((item) => {
    const word = normalise(item.word);
    const translation = normalise(item.translation);
    return (word.length > 1 && text.includes(word)) ||
      (translation.length > 2 && text.includes(translation));
  });
};

export function getTutorWelcome(lesson = null) {
  return lesson
    ? `¡Hola! I'm your Langolearning practice tutor.\n\nWe're working on “${lesson.title}”. Ask me about its vocabulary, pronunciation, or explanation. I can also give you a short practice question.\n\nNote: this is the frontend demo tutor, so its answers come from the built-in Spanish A1 course.`
    : "¡Hola! I'm your Langolearning practice tutor. 🌟\n\nI can help you practise beginner Spanish vocabulary, understand lesson concepts, review pronunciation tips, and try short practice questions.\n\nThis is the frontend demo version, using the built-in Spanish A1 course content rather than a live AI service.";
}

export function getTutorReply(message, { lesson = null } = {}) {
  const text = normalise(message);
  const vocabulary = findVocabulary(message, lesson);

  if (vocabulary) {
    return `${vocabulary.word} means “${vocabulary.translation}”.\n\nPronunciation guide: ${vocabulary.pronunciation || "Use the pronunciation notes in your lesson."}\n\nTry using “${vocabulary.word}” in a short Spanish sentence.`;
  }

  if (/(hello|greeting|greetings|good morning|good evening)/.test(text)) {
    return "Here are some useful Spanish greetings:\n\n• Hola — Hello\n• Buenos días — Good morning\n• Buenas tardes — Good afternoon\n• Buenas noches — Good evening / good night\n• Adiós — Goodbye\n\nTry greeting someone with “¡Hola! ¿Cómo estás?”";
  }

  if (/(thank|thanks)/.test(text)) {
    return "In Spanish, “gracias” means “thank you”.\n\nYou can also say “muchas gracias” for “thank you very much”.";
  }

  if (/(pronounc|sound|say aloud|how do i say)/.test(text)) {
    if (lesson?.pronunciation?.length) {
      return `Here are the pronunciation tips from “${lesson.title}”:\n\n${lesson.pronunciation.map((tip) => `• ${tip}`).join("\n")}\n\nChoose one vocabulary item from this lesson and practise saying it slowly.`;
    }
    return "I can help with pronunciation from the Spanish A1 lessons. Ask about a word, such as “¿Cómo se pronuncia gracias?”, or open a lesson and use “Ask the tutor about this lesson” for its specific pronunciation tips.";
  }

  if (/(quiz|challenge|test|practice|practise|exercise)/.test(text)) {
    const pool = (lesson?.vocabulary?.length ? lesson.vocabulary : SPANISH_A1_LESSONS.flatMap((item) => item.vocabulary || []));
    const item = pool[0];
    if (item) return `Quick practice! What does “${item.word}” mean in English?\n\nType your answer and check it against the lesson vocabulary.\n\nHint: ${item.pronunciation || "Try saying the word aloud first."}`;
  }

  if (/(grammar|why .*tener|age|sentence|word order)/.test(text)) {
    return "Here's a useful beginner Spanish pattern: “Tengo ... años” means “I am ... years old”. Spanish uses the verb tener (to have) when talking about age.\n\nExample: “Tengo quince años.” — “I am fifteen years old.”\n\nTry replacing quince with another number.";
  }

  if (/(lesson|this topic|what am i learning|explain)/.test(text) && lesson) {
    return `You're studying “${lesson.title}”.\n\n${lesson.explanation}\n\nKey vocabulary:\n${(lesson.vocabulary || []).slice(0, 5).map((item) => `• ${item.word} — ${item.translation}`).join("\n")}\n\nYou can ask me about any of these words or the lesson's pronunciation tips.`;
  }

  if (/(help|what can you do|options)/.test(text)) {
    return "I can help you with:\n\n• Spanish A1 vocabulary and meanings\n• Pronunciation tips from your lessons\n• Beginner grammar explanations\n• Short vocabulary practice prompts\n• Reviewing the topic of your current lesson\n\nTry asking “What does gracias mean?” or “Give me a practice question.”";
  }

  if (/(french|amharic|bonjour|merci)/.test(text)) {
    return "This demo tutor is currently focused on the built-in Spanish A1 course. French and Amharic tutor support can be added when those course materials are ready.";
  }

  return lesson
    ? `I can help with “${lesson.title}” and the Spanish A1 material. Try asking about a vocabulary word, pronunciation, the lesson explanation, or a short practice question.\n\nThis frontend demo uses prepared course content; live AI responses will be connected during backend development.`
    : "I can help with Spanish A1 vocabulary, pronunciation, and beginner grammar. Try asking “What does hola mean?”, “How do I say thank you?”, or “Give me a practice question.”\n\nThis is the frontend demo tutor. Live AI responses will be connected during backend development.";
}

export default { getTutorReply, getTutorWelcome };
