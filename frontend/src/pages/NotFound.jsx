import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page-container">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Link to="/">Return to Home</Link>
    </main>
  );
}

export default NotFound;