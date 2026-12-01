
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import Button from "../components/ui/button.jsx";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="homepage-shell">
      <section className="hero-section">
        <Navbar />

        <div className="hero-content">
          <h1>
            "With <span className="hero-highlight">languages</span>,
            <br />
            you are at <span className="hero-home">home</span> anywhere."
          </h1>

          <div className="hero-actions">
            <Button
              variant="primary"
              onClick={() => navigate("/register")}
            >
              ENROLL NOW
            </Button>

            <Button
              variant="secondary"
              onClick={() => navigate("/about")}
            >
              MORE ABOUT US
            </Button>
          </div>
        </div>
      </section>

      <section className="cards-section">
        <div className="language-card">
          <span className="language spanish">Spanish</span>
          <span className="language amharic">Amharic</span>
          <div className="language-globe">🌍</div>
          <span className="language french">French</span>
        </div>

        <div className="motivation-card">
          <p>
            "One language sets you in a
            <br />
            corridor for life.
            <br />
            Two languages open every door
            <br />
            along the way."
          </p>

          <Button
            variant="primary"
            onClick={() => navigate("/register")}
          >
            Join Now
          </Button>
        </div>

        <div className="features-card">
          <h2>KEY FEATURES</h2>

          <div className="feature-list">
            <span>Fun Activities</span>
            <span>Personalized Path</span>
            <span>Daily Progress</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;
