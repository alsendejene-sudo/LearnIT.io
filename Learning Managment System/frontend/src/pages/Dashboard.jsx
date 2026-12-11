
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import WordOfTheDay from "../components/features/wordoftheday.jsx";
import ProgressTracker from "../components/features/progresstracker.jsx";

const dashboardData = {
  student: {
    title: "Student Dashboard",
    welcome: "Ready to continue your learning journey?",
    stats: [
      ["04", "Enrolled Courses"],
      ["24", "Lessons Completed"],
      ["07", "Day Streak"],
      ["72%", "Overall Progress"],
    ],
    cards: [
      ["Continue Learning", "Pick up where you left off.", "/learn", "Start Learning →"],
      ["AI Language Tutor", "Practise languages with your AI tutor.", "/aitutor", "Meet Your Tutor →"],
      ["My Courses", "Explore your language-learning activities.", "/learn", "View Courses →"],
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
        {data.stats.map(([value, label]) => (
          <article className="dashboard-card stat-card" key={label}>
            <h2>{value}</h2>
            <p>{label}</p>
          </article>
        ))}
      </section>

      {role === "student" && (
        <section className="dashboard-learning">
          <WordOfTheDay />
          <ProgressTracker />
        </section>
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
