import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../App.css";

export default function LearnMore() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const businessFields = [
    {
      id: 1,
      title: "MSB Petroleium",
      description:
        "Providing reliable petroleum supply, fuel distribution, and energy solutions to support industrial, commercial, and transportation sectors across the nationwide.",
      color: "#0066FF",
      stats: "15+ Years Experience",
      team: "100+ Experts",
    },
    {
      id: 2,
      title: "MSB Logistics",
      description:
        "Delivering efficient logistics, transportation, and supply chain solutions with reliable nationwide operations and timely distribution services.",
      color: "#FF6B35",
      stats: "20+ Modern Fleet Vehicles",
      team: "15+ Years Experience",
    },
    {
      id: 3,
      title: "ECON LPG",
      description:
        "Providing reliable LPG supply with convenient online refill/cylinder purchase Services and nationwide delivery to support residential, commercial, and industrial energy needs efficiently.",
      color: "#00D96F",
      stats: "1000+ Clients",
      team: "20+ Years Customer experience",
    },
  ];

  const scrollToBusiness = () => {
    const businessSection = document.getElementById("business");
    if (businessSection) {
      const offset = 70;
      const elementPosition =
        businessSection.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  const handleGetInTouch = () => {
    navigate("/", { state: { scrollTo: "contact" } });
  };

  return (
    <>
      <Helmet>
        <title>Learn More – MSB Group | Energy, Logistics & LPG</title>
        <meta
          name="description"
          content="Discover MSB Group's three business pillars: Petroleum, Logistics, and LPG. Learn about our experience, mission, and commitment to energy innovation."
        />
      </Helmet>
      <div className="about-container">
        {/* Hero Section */}
        <section className={`hero ${isVisible ? "visible" : ""}`}>
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Powering Tomorrow’s <span className="highlight">Energy</span>{" "}
                Future
              </h1>
              <p className="hero-subtitle">
                MSB Group is a diversified energy and services company providing
                reliable LPG, logistics, and integrated solutions to support
                industrial, commercial, and residential needs.
              </p>
              <button className="cta-button" onClick={scrollToBusiness}>
                Our Expertise
              </button>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section id="about" className="founder-section">
          <div className="section-container">
            <div className="founder-grid">
              <div className="founder-image-wrapper">
                <div className="founder-image">
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient
                        id="avatarGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#0066FF" />
                        <stop offset="100%" stopColor="#00D96F" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="100"
                      cy="100"
                      r="95"
                      fill="url(#avatarGradient)"
                      opacity="0.1"
                      stroke="url(#avatarGradient)"
                      strokeWidth="2"
                    />
                    <circle
                      cx="100"
                      cy="80"
                      r="30"
                      fill="url(#avatarGradient)"
                    />
                    <path
                      d="M 60 140 Q 100 160 140 140 L 140 160 L 60 160 Z"
                      fill="url(#avatarGradient)"
                      opacity="0.8"
                    />
                  </svg>
                </div>
                <div className="badge">Founder & Director</div>
              </div>

              <div className="founder-content">
                <div className="section-label">Meet The Visionary</div>
                <h2 className="section-title">Malik Sherbaz</h2>
                <h3 className="founder-role">Founder & Director, MSB Group</h3>

                <p className="founder-bio">
                  With over 20 years of industry experience, Malik Sherbaz has
                  established MSB Group as a beacon of innovation and
                  excellence. His strategic vision has transformed three
                  distinct sectors, creating lasting value for stakeholders and
                  communities worldwide.
                </p>

                <div className="achievements">
                  <div className="achievement-item">
                    <div className="achievement-number">20+</div>
                    <div className="achievement-label">Years Experience</div>
                  </div>
                  <div className="achievement-item">
                    <div className="achievement-number">3</div>
                    <div className="achievement-label">Business Sectors</div>
                  </div>
                  <div className="achievement-item">
                    <div className="achievement-number">$2B+</div>
                    <div className="achievement-label">Market Value</div>
                  </div>
                </div>

                <p className="founder-quote">
                  "Success is not just about profits—it's about creating
                  meaningful impact and sustainable growth for all
                  stakeholders."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Business Fields Section */}
        <section id="business" className="business-section">
          <div className="section-container">
            <div className="section-header">
              <div className="section-label">Our Expertise</div>
              <h2 className="section-title">Three Pillars of Success</h2>
              <p className="section-description">
                MSB Group operates across three dynamic sectors, each driven by
                innovation and excellence.
              </p>
            </div>

            <div className="business-grid">
              {businessFields.map((field, index) => (
                <div
                  key={field.id}
                  className="business-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className="card-header"
                    style={{ borderColor: field.color }}
                  >
                    <h3 className="card-title">{field.title}</h3>
                  </div>
                  <p className="card-description">{field.description}</p>
                  <div className="card-stats">
                    <div className="stat">
                      <div className="stat-value">{field.stats}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-value">{field.team}</div>
                    </div>
                  </div>
                  <div
                    className="card-accent"
                    style={{ backgroundColor: field.color }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="section-container">
            <div className="stats-grid">
              <div className="stat-block">
                <div className="stat-number">1,750+</div>
                <div className="stat-text">Employees Nationwide</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">20+</div>
                <div className="stat-text">Years of Experience</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">Approved by</div>
                <div className="stat-text">OGRA</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">98%</div>
                <div className="stat-text">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="team" className="vision-section">
          <div className="section-container">
            <div className="vision-content">
              <div className="vision-text">
                <div className="section-label">Our Mission</div>
                <h2 className="section-title">
                  Powering Progress Through Energy Innovation
                </h2>
                <p>
                  MSB Energy is committed to delivering reliable, efficient, and
                  sustainable energy solutions through innovation, operational
                  excellence, and customer-focused services. Our mission is to
                  support industrial growth, strengthen energy accessibility,
                  and contribute to a more sustainable future across the region.
                </p>
                <ul className="vision-list">
                  <li>✓ Delivering reliable LPG and energy solutions</li>
                  <li>✓ Advancing sustainable and efficient energy services</li>
                  <li>✓ Supporting industrial and commercial growth</li>
                  <li>
                    ✓ Building long-term value through innovation and trust
                  </li>
                </ul>
              </div>
              <div className="vision-visual">
                <div className="gradient-box box-1"></div>
                <div className="gradient-box box-2"></div>
                <div className="gradient-box box-3"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="section-container">
            <div className="cta-content">
              <h2>Ready to Collaborate?</h2>
              <p>Let’s Drive Business Growth Together.</p>
              <button className="cta-button primary" onClick={handleGetInTouch}>
                Get In Touch
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
