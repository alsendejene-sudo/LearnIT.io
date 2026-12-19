import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

function Certificates() {
  const { user } = useAuth();
  const [certificates, setCertificates] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setCertificates(api.getCertificates());
    } catch (err) {
      setError(err.message || "Your certificates could not be loaded.");
    }
  }, [user?.id]);

  return (
    <main className="page-container certificates-page">
      <Link to="/dashboard" className="course-back-link">← Back to Dashboard</Link>
      <header className="certificates-page-heading">
        <p className="course-eyebrow">YOUR ACHIEVEMENTS</p>
        <h1>My Certificates</h1>
        <p>Every completed course is a step worth celebrating.</p>
      </header>

      {error && <p className="certificate-error" role="alert">{error}</p>}
      {certificates.length ? (
        <div className="certificates-list">
          {certificates.map((certificate) => (
            <article className="certificate-document" key={certificate.id}>
              <div className="certificate-document-inner">
                <p className="certificate-brand">LANGOLEARNING</p>
                <div className="certificate-seal" aria-hidden="true">✦</div>
                <p className="certificate-kicker">CERTIFICATE OF COMPLETION</p>
                <h2>This certificate is proudly presented to</h2>
                <p className="certificate-recipient">{certificate.studentName}</p>
                <p className="certificate-description">
                  for successfully completing the course
                </p>
                <h3 className="certificate-course-name">{certificate.courseName}</h3>
                <p className="certificate-language">{certificate.language}</p>
                <div className="certificate-footer">
                  <div>
                    <span>{formatDate(certificate.completionDate)}</span>
                    <small>DATE COMPLETED</small>
                  </div>
                  <div className="certificate-signature">
                    <strong>LangoLearning</strong>
                    <small>LEARNING PLATFORM</small>
                  </div>
                </div>
              </div>
              <div className="certificate-document-actions">
                <button type="button" onClick={() => window.print()}>Print Certificate</button>
                <span>Certificate ID: {certificate.id}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="certificate-empty dashboard-card">
          <div aria-hidden="true">🏅</div>
          <h2>Your first certificate is waiting</h2>
          <p>Complete every lesson in an enrolled course to earn a certificate.</p>
          <Link className="basket-primary-link" to="/courses">Continue Learning →</Link>
        </section>
      )}
    </main>
  );
}

export default Certificates;
