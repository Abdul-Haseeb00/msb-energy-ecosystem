import "./LearnMore.css";
import { Helmet } from "react-helmet-async"; // ← add
import { Link } from "react-router-dom";

const features = [
  {
    title: "Safety First",
    description:
      "ADR‑compliant drivers, real‑time tracking, and rigorous safety protocols for every journey.",
    icon: "🛡️",
  },
  {
    title: "Timely Deliveries",
    description:
      "Optimised routes and 24/7 dispatch centres ensure your cargo arrives exactly when needed.",
    icon: "⏱️",
  },
  {
    title: "Nationwide Coverage",
    description:
      "Extensive hub network covering all major cities and remote areas of Pakistan.",
    icon: "🇵🇰",
  },
];

export default function LearnMore() {
  return (
    <div className="lm-page">
      <Helmet>
        <title>Learn More – MSB Logistics</title>
        <meta
          name="description"
          content="Discover more about MSB Logistics services, safety standards, and nationwide petroleum transportation solutions."
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="lm-hero">
        <div className="lm-hero-overlay">
          <h1>About MSB Logistics</h1>
          <p className="lm-hero-sub">
            Safe, reliable, and efficient petroleum transportation across
            Pakistan.
          </p>
        </div>
      </section>

      {/* Intro / About Section */}
      <section className="lm-intro">
        <div className="lm-container">
          <p className="lm-intro-text">
            MSB Logistics, a division of MSB Energy, is dedicated to providing
            safe, reliable, and efficient petroleum transportation across
            Pakistan. With years of industry experience and a strong commitment
            to excellence, we ensure that every delivery meets the highest
            standards of safety and reliability.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="lm-features">
        <div className="lm-container">
          <h2 className="lm-section-title">Why Choose Us</h2>
          <div className="lm-features-grid">
            {features.map((feat, idx) => (
              <div className="lm-feature-card" key={idx}>
                <div className="lm-feature-icon">{feat.icon}</div>
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="lm-cta">
        <div className="lm-container">
          <h2>Ready to move your cargo?</h2>
          <p>Contact us today for a custom logistics solution.</p>
          <Link to="/contact" className="lm-btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
