import { Link } from "react-router-dom";

function Register() {
  return (
    <main className="page-container">
      <h1>Create Your Account</h1>
      <p>Start your language-learning journey today.</p>

      <form>
        <div>
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            required
          />
        </div>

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
            placeholder="Create a password"
            required
          />
        </div>

        <button type="submit">Create Account</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Log In</Link>
      </p>

      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default Register;