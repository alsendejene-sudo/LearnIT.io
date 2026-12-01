import { Link } from "react-router-dom";

function Login() {
  return (
    <main className="page-container">
      <h1>Welcome Back</h1>
      <p>Log in to continue your learning journey.</p>

      <form>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit">Log In</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>

      <Link to="/">Back to Home</Link>
    </main>
  );
}
export default Login;