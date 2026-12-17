import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

function getCourseTitle(course) {
  return course.title || course.name || "Untitled course";
}

function getCourseLanguage(course) {
  return course.language || course.targetLanguage || "Language not specified";
}

function getCourseDifficulty(course) {
  return course.difficulty || course.level || "All levels";
}

function getCourseLessonCount(course) {
  if (Array.isArray(course.lessons)) return course.lessons.length;
  if (Array.isArray(course.lessonIds)) return course.lessonIds.length;
  const count = Number(course.lessonCount);
  return Number.isFinite(count) && count > 0 ? count : null;
}

function CourseCard({ course, enrolled, onEnroll, enrolling }) {
  const lessonCount = getCourseLessonCount(course);
  const progress = course.progress;

  return (
    <article className="course-card dashboard-card">
      <div className="course-card-topline">
        <span>{getCourseLanguage(course)}</span>
        <span>{getCourseDifficulty(course)}</span>
      </div>
      <h3>{getCourseTitle(course)}</h3>
      <p className="course-card-description">
        {course.description || "Explore this course and build your language skills."}
      </p>
      <div className="course-card-meta">
        <span>{lessonCount === null ? "Lesson count not provided" : `${lessonCount} ${lessonCount === 1 ? "lesson" : "lessons"}`}</span>
        {enrolled && <span className="course-enrolled-label">Enrolled</span>}
      </div>

      {enrolled && (
        <div className="course-progress-block">
          {progress?.available ? (
            <>
              <div className="course-progress-heading">
                <span>Course progress</span>
                <strong>{progress.percent}%</strong>
              </div>
              <div
                className="course-progress-track"
                role="progressbar"
                aria-label={`${getCourseTitle(course)} progress`}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={progress.percent}
              >
                <span style={{ width: `${progress.percent}%` }} />
              </div>
              <small>{progress.completedLessons} of {progress.totalLessons} lessons completed</small>
            </>
          ) : (
            <small>Course progress will appear when lessons are connected to this course.</small>
          )}
        </div>
      )}

      {enrolled ? (
        <Link
  className="course-card-action"
  to={`/courses/${course.id}`}
>
  Open Course →
</Link>
      ) : (
        <button
          className="course-card-action course-enroll-button"
          type="button"
          onClick={() => onEnroll(course.id)}
          disabled={enrolling}
        >
          {enrolling ? "Enrolling…" : "Enroll in Course →"}
        </button>
      )}
    </article>
  );
}

function Courses() {
  const [availableCourses, setAvailableCourses] = useState([]);
  const [studentCourses, setStudentCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingCourseId, setEnrollingCourseId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadCourses = useCallback(() => {
    setLoading(true);
    setError("");

    try {
      setAvailableCourses(api.getAvailableCourses());
      setStudentCourses(api.getStudentCourses());
    } catch (loadError) {
      setError(loadError.message || "Unable to load courses right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const enrolledIds = new Set(studentCourses.map((course) => String(course.id)));
  const discoverableCourses = availableCourses.filter(
    (course) => !enrolledIds.has(String(course.id))
  );

  function handleEnroll(courseId) {
    setEnrollingCourseId(courseId);
    setError("");
    setNotice("");

    try {
      api.enrollInCourse(courseId);
      loadCourses();
      setNotice("You're enrolled! The course is now in My Courses.");
    } catch (enrollError) {
      setError(enrollError.message || "We couldn't enroll you in this course.");
    } finally {
      setEnrollingCourseId(null);
    }
  }

  return (
    <main className="courses-page">
      <header className="courses-page-header">
        <div>
          <p className="dashboard-eyebrow">YOUR LEARNING LIBRARY</p>
          <h1>Courses</h1>
          <p>Discover published courses and keep track of the ones you've joined.</p>
        </div>
        <Link className="courses-back-link" to="/dashboard">← Back to Dashboard</Link>
      </header>

      {error && <p className="courses-feedback courses-error" role="alert">{error}</p>}
      {notice && <p className="courses-feedback courses-success" role="status">{notice}</p>}

      {loading ? (
        <div className="courses-empty-state dashboard-card">Loading your courses…</div>
      ) : (
        <>
          <section className="courses-section" aria-labelledby="my-courses-heading">
            <div className="courses-section-heading">
              <div>
                <p className="dashboard-eyebrow">YOUR ACTIVE LEARNING</p>
                <h2 id="my-courses-heading">My Courses</h2>
              </div>
              <span className="courses-count">{studentCourses.length} enrolled</span>
            </div>

            {studentCourses.length > 0 ? (
              <div className="courses-grid">
                {studentCourses.map((course) => (
                  <CourseCard key={course.id} course={course} enrolled />
                ))}
              </div>
            ) : (
              <div className="courses-empty-state dashboard-card">
                <h3>You haven't enrolled in a course yet.</h3>
                <p>Browse the published courses below and enroll to add one to your learning space.</p>
              </div>
            )}
          </section>

          <section className="courses-section" aria-labelledby="discover-courses-heading">
            <div className="courses-section-heading">
              <div>
                <p className="dashboard-eyebrow">FIND SOMETHING NEW</p>
                <h2 id="discover-courses-heading">Explore Courses</h2>
              </div>
              <span className="courses-count">{discoverableCourses.length} available</span>
            </div>

            {discoverableCourses.length > 0 ? (
              <div className="courses-grid">
                {discoverableCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    enrolled={false}
                    onEnroll={handleEnroll}
                    enrolling={String(enrollingCourseId) === String(course.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="courses-empty-state dashboard-card">
                <h3>No new published courses are available right now.</h3>
                <p>When teachers publish approved courses, they'll appear here.</p>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Courses;
