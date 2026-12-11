
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="page-container">
      <h1>About Langolearning</h1>

      <p>
        Langolearning makes language learning simple, fun, and
        accessible for everyone.
      </p>

      <section>
        <h2>Our Mission</h2>
        <p>
          Our goal is to help learners explore new languages,
          build confidence, and connect with different cultures.
        </p>
      </section>

      <section>
        <h2>What You Can Do</h2>
        <p>
          Learn new vocabulary, practise your skills, play
          interactive learning games, and track your progress.
        </p>
      </section>

      <section>
        <h2>Start Learning</h2>
        <p>
          Ready to begin your language-learning journey?
        </p>

        <Link to="/register">Join Langolearning</Link>
      </section>

      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default About;
