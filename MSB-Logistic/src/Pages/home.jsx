import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="scroll-indicator">
          <Link to="/contact" className="glass-button">
            Connect with us
            <span className="arrow-icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5v14M12 19l-7-7M12 19l7-7" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
