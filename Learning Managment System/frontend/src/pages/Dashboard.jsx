import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <main className="page-container">
      <h1>Welcome to Your Dashboard</h1>

      <p>Your language-learning journey starts here.</p>

      <section>
        <h2>My Learning</h2>
        <p>You haven't enrolled in any courses yet.</p>
      </section>

      <section>
        <h2>Daily Progress</h2>
        <p>Your learning progress will appear here.</p>
      </section>

      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default Dashboard;