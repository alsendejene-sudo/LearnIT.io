
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import Button from "../components/ui/button.jsx";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="homepage-shell">
      {/* HERO */}
      <section className="hero-section">
        <Navbar />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot"></span>
            YOUR WORLD. YOUR LANGUAGES. YOUR JOURNEY.
          </div>

          <h1>
            The world speaks.
            <br />
            <span className="hero-highlight">You should too.</span>
          </h1>

          <p className="hero-description">
            Discover new languages, build real skills, and connect
            with the world. Your next adventure starts with one word.
          </p>

          <div className="hero-actions">
            <Button
              variant="primary"
              onClick={() => navigate("/register")}
            >
              START LEARNING <span>→</span>
            </Button>

            <Button
              variant="secondary"
              onClick={() => navigate("/about")}
            >
              EXPLORE LANGOLEARNING
            </Button>
          </div>

          <div className="hero-bottom-note">
            <span>🌍</span>
            French · Spanish · Amharic
          </div>
        </div>

        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">
        <div className="intro-heading">
          <span className="section-eyebrow">WHY LANGOLEARNING?</span>
          <h2>
            More than words.
            <br />
            <span>More possibilities.</span>
          </h2>
        </div>

        <p>
          Learning a language opens doors to new cultures, friendships,
          and opportunities. We make that journey simple, engaging,
          and yours to shape.
        </p>
      </section>

      {/* FEATURE CARDS */}
      <section className="cards-section">
        <article className="feature-card language-card">
          <div className="feature-card-top">
            <span className="feature-number">01 / LANGUAGES</span>
            <span className="feature-icon">🌍</span>
          </div>

          <div className="language-cloud">
            <span className="language spanish">Hola</span>
            <span className="language amharic">ሰላም</span>
            <span className="language french">Bonjour</span>
          </div>

          <div className="feature-card-copy">
            <h3>Explore languages.</h3>
            <p>
              Discover French, Spanish, Amharic and more.
              Find a language that inspires you.
            </p>
          </div>
        </article>

        <article className="feature-card motivation-card">
          <div className="feature-card-top">
            <span className="feature-number">02 / YOUR JOURNEY</span>
            <span className="feature-icon">✦</span>
          </div>

          <div className="motivation-quote">
            "One language sets you in a corridor for life.
            Two languages open every door along the way."
          </div>

          <div className="feature-card-copy">
            <h3>Make every word count.</h3>
            <p>
              Learn at your own pace and turn small daily
              steps into meaningful progress.
            </p>
          </div>
        </article>

        <article className="feature-card features-card">
          <div className="feature-card-top">
            <span className="feature-number">03 / THE EXPERIENCE</span>
            <span className="feature-icon">⚡</span>
          </div>

          <div className="feature-symbol">✳</div>

          <div className="feature-card-copy">
            <h3>Learning, upgraded.</h3>
            <ul className="feature-list">
              <li><span>✓</span> Interactive activities</li>
              <li><span>✓</span> Vocabulary practice</li>
              <li><span>✓</span> Daily progress tracking</li>
            </ul>
          </div>
        </article>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta">
        <div>
          <span className="section-eyebrow">YOUR NEXT CHAPTER</span>
          <h2>Ready to find your voice?</h2>
          <p>Your language journey starts here.</p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate("/register")}
        >
          JOIN LANGOLEARNING →
        </Button>
      </section>

      <Footer />
    </main>
  );
}

export default Home;
