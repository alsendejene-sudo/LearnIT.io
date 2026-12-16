// Build personalized suggestions from the current student's recorded learning activity.
import { lessons } from "../data/lessons.js";

export function buildStudentRecommendations(records) {
  const completedLessonIds = new Set(
    records
      .filter((record) => record.type === "lesson_completed")
      .map((record) => String(record.lessonId ?? record.referenceId))
  );

  const lastAccessed = [...records]
    .filter((record) => record.type === "lesson_accessed")
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.updatedAt || 0) -
        new Date(a.createdAt || a.updatedAt || 0)
    )[0];

  const incompleteLessons = lessons.filter(
    (lesson) => !completedLessonIds.has(String(lesson.id))
  );

  // Prioritize the student's most recently opened lesson if it is unfinished,
  // then suggest other unfinished lessons in the same language.
  return incompleteLessons.sort((a, b) => {
    const aWasLastAccessed = String(a.id) === String(lastAccessed?.lessonId);
    const bWasLastAccessed = String(b.id) === String(lastAccessed?.lessonId);
    if (aWasLastAccessed !== bWasLastAccessed) return aWasLastAccessed ? -1 : 1;

    const preferredLanguage = lastAccessed?.language;
    const aMatchesLanguage = preferredLanguage && a.language === preferredLanguage;
    const bMatchesLanguage = preferredLanguage && b.language === preferredLanguage;
    if (aMatchesLanguage !== bMatchesLanguage) return aMatchesLanguage ? -1 : 1;

    return lessons.indexOf(a) - lessons.indexOf(b);
  }).slice(0, 2);
}

