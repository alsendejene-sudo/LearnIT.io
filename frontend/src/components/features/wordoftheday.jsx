
function WordOfTheDay() {
  const word = {
    text: "Bonjour",
    language: "French",
    translation: "Hello / Good morning",
    pronunciation: "bohn-zhoor",
    example: "Bonjour, comment allez-vous ?",
    meaning: "A friendly greeting used when meeting someone."
  };

  return (
    <section className="word-of-the-day">
      <p>WORD OF THE DAY</p>

      <h2>{word.text}</h2>
      <p>{word.language}</p>

      <h3>{word.translation}</h3>

      <p>
        <strong>Pronunciation:</strong> {word.pronunciation}
      </p>

      <p>{word.meaning}</p>

      <p>
        <strong>Example:</strong> {word.example}
      </p>
    </section>
  );
}

export default WordOfTheDay;
