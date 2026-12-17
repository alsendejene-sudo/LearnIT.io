
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import WordOfTheDay from "../components/features/wordoftheday.jsx";
import ProgressTracker from "../components/features/progresstracker.jsx";
import api from "../services/api.js";
import { buildStudentRecommendations } from "../utils/learningRecommendations.js";

const dashboardData = {
  student: {
    title: "Student Dashboard",
    welcome: "Ready to continue your learning journey?",
    stats: [],
    cards: [
      ["Continue Learning", "Pick up where you left off.", "/learn", "Start Learning →"],
      ["AI Language Tutor", "Practise languages with your AI tutor.", "/aitutor", "Meet Your Tutor →"],
      ["My Courses", "Browse published courses and manage your enrollments.", "/courses", "View Courses →"],
      ["Quiz Centre", "Test what you have learned and review your results.", "/quizzes", "Take a Quiz →"],
      ["Practice", "Build vocabulary and improve your skills.", "/learn", "Practice Now →"],
    ],
  },

  teacher: {
    title: "Teacher Dashboard",
    welcome: "Welcome to your teaching workspace.",
    stats: [
      ["08", "My Courses"],
      ["120", "My Students"],
      ["05", "Pending Reviews"],
      ["03", "Course Drafts"],
    ],
    cards: [
      ["My Courses", "Create and manage your language courses.", "/learn", "Manage Courses →"],
      ["Student Progress", "Monitor student learning and achievements.", "/learn", "View Progress →"],
      ["Course Submissions", "Track courses awaiting admin approval.", "/learn", "View Submissions →"],
      ["Quiz Management", "Create and manage quizzes for your courses.", "/learn", "Manage Quizzes →"],
    ],
  },

  admin: {
    title: "Admin Dashboard",
    welcome: "Manage your Langolearning platform.",
    stats: [
      ["500", "Total Users"],
      ["420", "Students"],
      ["35", "Teachers"],
      ["07", "Pending Courses"],
    ],
    cards: [
      ["User Management", "Manage student, teacher and parent accounts.", "/dashboard", "Manage Users →"],
      ["Course Approvals", "Review and approve teacher course submissions.", "/dashboard", "Review Courses →"],
      ["Role Management", "Oversee platform roles and permissions.", "/dashboard", "Manage Roles →"],
      ["Platform Activity", "Monitor platform activity and reports.", "/dashboard", "View Activity →"],
    ],
  },

  parent: {
    title: "Parent Dashboard",
    welcome: "Follow your child's learning journey.",
    stats: [
      ["01", "Linked Children"],
      ["03", "Active Courses"],
      ["24", "Lessons Completed"],
      ["72%", "Learning Progress"],
    ],
    cards: [
      ["Child's Progress", "Follow your child's learning progress.", "/dashboard", "View Progress →"],
      ["Courses", "See the courses your child is taking.", "/dashboard", "View Courses →"],
      ["Achievements", "Celebrate completed lessons and milestones.", "/dashboard", "View Achievements →"],
      ["Learning Activity", "See your child's recent learning activity.", "/dashboard", "View Activity →"],
    ],
  },
};

function Dashboard() {
  const { user, logout } = useAuth();
  const role = user?.role?.toLowerCase() || "student";
  const data = dashboardData[role] || dashboardData.student;
  const [studentSummary, setStudentSummary] = useState(null);
  const [summaryError, setSummaryError] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [studentCourses, setStudentCourses] = useState([]);

  useEffect(() => {
    if (role !== "student") return;

    try {
      setStudentSummary(api.getStudentLearningSummary());
      setRecommendations(buildStudentRecommendations(api.getProgress(user.id)));
      setStudentCourses(api.getStudentCourses());
      setSummaryError("");
    } catch (error) {
      setSummaryError(error.message || "Unable to load your learning summary.");
      setRecommendations([]);
      setStudentCourses([]);
    }
  }, [role, user?.id]);

  const studentStats = studentSummary
    ? [
        [studentSummary.enrolledCourses, "Enrolled Courses"],
        [studentSummary.lessonsCompleted, "Lessons Completed"],
        [studentSummary.quizzesCompleted, "Quizzes Completed"],
        [studentSummary.averageQuizScore === null
          ? "—"
          : `${studentSummary.averageQuizScore}%`, "Average Quiz Score"],
      ]
    : [["—", "Enrolled Courses"], ["—", "Lessons Completed"], ["—", "Quizzes Completed"], ["—", "Average Quiz Score"]];

  function formatActivity(activity) {
    if (activity.type === "lesson_completed") {
      return activity.lessonTitle || activity.title || "Completed a lesson";
    }
    if (activity.type === "quiz_completed") {
      return activity.title || "Completed a quiz";
    }
    if (activity.type === "word_learned") {
      return `Learned ${activity.word || "a new word"}`;
    }
    return activity.title || "Learning activity";
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">LANGOLEARNING WORKSPACE</p>
          <h1>Welcome, {user?.name || "Learner"}!</h1>
          <p>{data.welcome}</p>
        </div>

        <div className="dashboard-header-actions">
          <span className="dashboard-role">{role.toUpperCase()}</span>
          <button onClick={logout} className="dashboard-logout">
            Log Out
          </button>
        </div>
      </header>

      <section className="dashboard-stats">
        {(role === "student" ? studentStats : data.stats).map(([value, label]) => (
          <article className="dashboard-card stat-card" key={label}>
            <h2>{value}</h2>
            <p>{label}</p>
          </article>
        ))}
      </section>

      {role === "student" && (
        <>
          {summaryError && (
            <p className="dashboard-data-error" role="alert">{summaryError}</p>
          )}
          <section className="dashboard-learning">
            <WordOfTheDay />
            <ProgressTracker />
          </section>
          <section className="continue-learning-card dashboard-card">
            <div className="continue-learning-copy">
              <p className="dashboard-eyebrow">PICK UP WHERE YOU LEFT OFF</p>
              <h2>{studentSummary?.lastAccessedLesson?.lessonTitle || "Ready for your first lesson?"}</h2>
              <p>
                {studentSummary?.lastAccessedLesson
                  ? `${studentSummary.lastAccessedLesson.language} · ${studentSummary.lastAccessedLesson.description}`
                  : "Choose a lesson and your latest learning activity will appear here."}
              </p>
            </div>
            <Link
              className="continue-learning-action"
              to={studentSummary?.lastAccessedLesson
                ? `/learn?lesson=${encodeURIComponent(studentSummary.lastAccessedLesson.lessonId)}`
                : "/learn"}
            >
              {studentSummary?.lastAccessedLesson ? "Continue Lesson →" : "Explore Lessons →"}
            </Link>
          </section>
          <section className="recommended-learning-section" aria-labelledby="recommended-learning-title">
            <div className="recommended-learning-heading">
              <div>
                <p className="dashboard-eyebrow">YOUR NEXT STEPS</p>
                <h2 id="recommended-learning-title">Recommended Learning</h2>
                <p>Suggestions based on your lesson history.</p>
              </div>
            </div>

            {recommendations.length > 0 ? (
              <div className="recommended-learning-grid">
                {recommendations.map((lesson, index) => (
                  <article className="dashboard-card recommended-learning-card" key={lesson.id}>
                    <div className="recommended-learning-card-topline">
                      <span>{lesson.language}</span>
                      <span>{index === 0 ? "Next up" : "Also recommended"}</span>
                    </div>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                    <Link to={`/learn?lesson=${encodeURIComponent(lesson.id)}`}>
                      Start lesson →
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="dashboard-card recommended-learning-empty">
                <h3>You've completed every available lesson!</h3>
                <p>More learning activities can be added as new lessons become available.</p>
                <Link to="/learn">Review your lessons →</Link>
              </div>
            )}
          </section>

          <section className="dashboard-enrolled-courses" aria-labelledby="dashboard-courses-title">
            <div className="dashboard-activity-heading">
              <div>
                <p className="dashboard-eyebrow">YOUR LEARNING PATH</p>
                <h2 id="dashboard-courses-title">My Courses</h2>
              </div>
              <Link to="/courses">Browse courses →</Link>
            </div>
            {studentCourses.length > 0 ? (
              <div className="dashboard-course-preview-grid">
                {studentCourses.slice(0, 3).map((course) => (
                  <article className="dashboard-card dashboard-course-preview" key={course.id}>
                    <p>{course.language || course.targetLanguage || "Language course"}</p>
                    <h3>{course.title || course.name || "Untitled course"}</h3>
                    <span>{course.progress?.available
                      ? `${course.progress.percent}% complete`
                      : "Enrolled"}</span>
                    <Link to="/courses">View course →</Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="dashboard-card dashboard-courses-empty">
                <p>You haven't enrolled in a course yet.</p>
                <Link to="/courses">Explore published courses →</Link>
              </div>
            )}
          </section>

          <section className="dashboard-activity dashboard-card">
            <div className="dashboard-activity-heading">
              <div>
                <p className="dashboard-eyebrow">KEEP YOUR MOMENTUM</p>
                <h2>Recent learning activity</h2>
              </div>
              <Link to="/learn">Go to learning →</Link>
            </div>
            {studentSummary?.recentActivity?.length ? (
              <ul className="dashboard-activity-list">
                {studentSummary.recentActivity.map((activity) => (
                  <li key={activity.id}>
                    <span className="activity-dot" aria-hidden="true" />
                    <span>{formatActivity(activity)}</span>
                    <time dateTime={activity.createdAt || activity.updatedAt}>
                      {new Date(activity.createdAt || activity.updatedAt).toLocaleDateString()}
                    </time>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dashboard-empty-activity">
                Your completed lessons and quizzes will appear here. Start with your first learning activity.
              </p>
            )}
          </section>
        </>
      )}

      <section className="dashboard-section">
        <h2>{role === "student" ? "Your Learning Space" : "Your Workspace"}</h2>

        <div className="dashboard-grid">
          {data.cards.map(([title, description, path, action]) => (
            <article className="dashboard-card feature-dashboard-card" key={title}>
              <div className="dashboard-card-icon">✦</div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to={path}>{action}</Link>
            </article>
          ))}
        </div>
      </section>

      <footer className="dashboard-footer">
        <Link to="/">← Back to Home</Link>
        <p>Keep learning. Keep growing. 🌍</p>
      </footer>
    </main>
  );
}

export default Dashboard;
