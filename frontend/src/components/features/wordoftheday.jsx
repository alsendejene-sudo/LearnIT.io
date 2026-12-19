import { SPANISH_A1_COURSE, SPANISH_A1_LESSONS } from "../../data/spanishA1.js";

function getCourseVocabulary(course) {
  if (!course) return [];

  if (String(course.id) === String(SPANISH_A1_COURSE.id)) {
    return SPANISH_A1_LESSONS.flatMap((lesson) =>
      (lesson.vocabulary || []).map((item) => ({
        ...item,
        language: course.language || "Spanish",
        lessonTitle: lesson.title,
      }))
    );
  }

  const lessons = Array.isArray(course.lessons) ? course.lessons : [];
  const lessonVocabulary = lessons.flatMap((lesson) =>
    Array.isArray(lesson?.vocabulary)
      ? lesson.vocabulary.map((item) => ({
          ...item,
          language: course.language || course.targetLanguage || "Your course",
          lessonTitle: lesson.title || "",
        }))
      : []
  );

  const courseVocabulary = Array.isArray(course.vocabulary)
    ? course.vocabulary.map((item) => ({
        ...item,
        language: course.language || course.targetLanguage || "Your course",
      }))
    : [];

  return [...lessonVocabulary, ...courseVocabulary];
}

function getDayOfYear(date) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((today - start) / 86400000);
}

function WordOfTheDay({ course }) {
  const vocabulary = getCourseVocabulary(course);
  const word = vocabulary.length
    ? vocabulary[getDayOfYear(new Date()) % vocabulary.length]
    : null;

  return (
    <section className="word-of-the-day">
      <p>WORD OF THE DAY</p>

      {word ? (
        <>
          <h2>{word.word || word.text || word.term}</h2>
          <p>{word.language}</p>

          <h3>{word.translation || word.meaning || "Translation not provided"}</h3>

          {word.pronunciation && (
            <p>
              <strong>Pronunciation:</strong> {word.pronunciation}
            </p>
          )}

          {word.lessonTitle && <p>From: {word.lessonTitle}</p>}

          {word.example && (
            <p>
              <strong>Example:</strong> {word.example}
            </p>
          )}
        </>
      ) : (
        <>
          <h2>Keep learning!</h2>
          <p>{course ? (course.language || course.title || "Your course") : "No course selected"}</p>
          <h3>
            {course
              ? "Word of the Day will appear when this course has vocabulary available."
              : "Enroll in a course to get a word from your learning path."}
          </h3>
        </>
      )}
    </section>
  );
}

export default WordOfTheDay;
