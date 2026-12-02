import React from "react";
import Footer from "../Components/Footer";
import "./About.css";
import Attock from "../assets/Attock.webp";
import Burshane from "../assets/Burshane.webp";
import FonGas from "../assets/FonGas.webp";
import JJVL from "../assets/JJVL.webp";
import Parco from "../assets/Parco.webp";
import Shell from "../assets/Shell.webp";

const About = () => {
  return (
    <>
      <div className="about-page">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="hero-content">
            <h1>Powering Progress Through Energy</h1>
            <p>
              Econ LPG - Delivering reliable energy solutions since the 2020s
            </p>
          </div>
          <div className="hero-pattern"></div>
        </div>

        <div className="about-container">
          {/* Mission & Vision */}
          <div className="mission-vision">
            <div className="mission-card">
              <div className="icon-circle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide LPG to every household in the most economical way,
                ensuring affordability and accessibility.
              </p>
            </div>

            <div className="vision-card">
              <div className="icon-circle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  <path
                    fillRule="evenodd"
                    d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>
                Expand LPG import from international vendors by 2024 to ensure
                consistent quality supply and reduced consumer cost.
              </p>
            </div>
          </div>

          {/* Company Overview */}
          <div className="section overview-section">
            <div className="section-header">
              <div className="decorative-line"></div>
              <h2>Company Overview</h2>
            </div>
            <div className="overview-grid">
              <div className="overview-item">
                <span className="overview-label">Founded</span>
                <span className="overview-value">Late 2020s</span>
              </div>
              <div className="overview-item">
                <span className="overview-label">Employees</span>
                <span className="overview-value">35+</span>
              </div>
              <div className="overview-item">
                <span className="overview-label">Industry</span>
                <span className="overview-value">Energy & Petroleum (LPG)</span>
              </div>
              <div className="overview-item">
                <span className="overview-label">Headquarters</span>
                <span className="overview-value">
                  Scheme 3, Chaklala Cantt, Rawalpindi
                </span>
              </div>
            </div>
          </div>

          {/* Services & Goals */}
          <div className="services-goals">
            <div className="services-section">
              <div className="section-header">
                <div className="decorative-line"></div>
                <h2>Our Services</h2>
              </div>
              <div className="services-content">
                <p>
                  Specializing in the distribution of Liquified Petroleum Gas
                  (LPG) for:
                </p>
                <div className="service-types">
                  <div className="service-type">
                    <div className="service-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                      </svg>
                    </div>
                    <span>Domestic Use</span>
                  </div>
                  <div className="service-type">
                    <div className="service-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M5.223 2.25c-.497 0-.974.198-1.325.55l-1.3 1.298A3.75 3.75 0 007.5 9.75c.627.47 1.406.75 2.25.75.844 0 1.624-.28 2.25-.75.626.47 1.406.75 2.25.75.844 0 1.623-.28 2.25-.75a3.75 3.75 0 004.902-5.652l-1.3-1.299a1.875 1.875 0 00-1.325-.549H5.223z" />
                        <path
                          fillRule="evenodd"
                          d="M3 20.25v-8.755c1.42.674 3.08.673 4.5 0A5.234 5.234 0 009.75 12c.804 0 1.568-.182 2.25-.506a5.234 5.234 0 002.25.506c.804 0 1.567-.182 2.25-.506 1.42.674 3.08.675 4.5.001v8.755h.75a.75.75 0 010 1.5H2.25a.75.75 0 010-1.5H3zm3-6a.75.75 0 01.75-.75h3a.75.75 0 01.75.75v3a.75.75 0 01-.75.75h-3a.75.75 0 01-.75-.75v-3zm8.25-.75a.75.75 0 00-.75.75v5.25c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-5.25a.75.75 0 00-.75-.75h-3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span>Commercial Use</span>
                  </div>
                  <div className="service-type">
                    <div className="service-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.5 12.75a6 6 0 0111.573-2.226 3.75 3.75 0 014.133 4.303A4.5 4.5 0 0118 20.25H6.75a5.25 5.25 0 01-2.23-10.004 6.072 6.072 0 01-.02-.496z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span>Industrial Use</span>
                  </div>
                </div>
                <p className="safety-note">
                  We prioritize safety, reliability, and affordability in all
                  our operations.
                </p>
              </div>
            </div>

            <div className="goals-section">
              <div className="section-header">
                <div className="decorative-line"></div>
                <h2>Strategic Goals</h2>
              </div>
              <div className="goals-timeline">
                <div className="goal-item">
                  <div className="goal-marker">2024</div>
                  <div className="goal-content">
                    <h4>Start LPG imports</h4>
                    <p>
                      Begin imports from global vendors to ensure consistent
                      quality supply
                    </p>
                  </div>
                </div>
                <div className="goal-item">
                  <div className="goal-marker">2025</div>
                  <div className="goal-content">
                    <h4>Market expansion</h4>
                    <p>Expand market reach across all regions of Pakistan</p>
                  </div>
                </div>
                <div className="goal-item">
                  <div className="goal-marker">20Yr</div>
                  <div className="goal-content">
                    <h4>Customer experience</h4>
                    <p>Continuously enhance customer service experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Responsibility */}
          <div className="section responsibility-section">
            <div className="section-header">
              <div className="decorative-line"></div>
              <h2>Corporate Responsibility</h2>
            </div>
            <div className="responsibility-content">
              <p>
                Econ LPG is committed to sustainability, safety, and community
                engagement. We minimize environmental impact and uphold social
                responsibility in all operations.
              </p>
              <div className="responsibility-pillars">
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8.161 2.58a1.875 1.875 0 011.678 0l4.993 2.498c.106.052.23.052.336 0l3.869-1.935A1.875 1.875 0 0121.75 4.82v12.485c0 .71-.401 1.36-1.037 1.677l-4.875 2.437a1.875 1.875 0 01-1.676 0l-4.994-2.497a.375.375 0 00-.336 0l-3.868 1.935A1.875 1.875 0 012.25 19.18V6.695c0-.71.401-1.36 1.036-1.677l4.875-2.437zM9 6a.75.75 0 01.75.75V15a.75.75 0 01-1.5 0V6.75A.75.75 0 019 6zm6.75 3a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h4>Sustainability</h4>
                </div>
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h4>Safety</h4>
                </div>
                <div className="pillar">
                  <div className="pillar-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z"
                        clipRule="evenodd"
                      />
                      <path d="M5.082 14.254a8.287 8.287 0 00-1.308 5.135 9.687 9.687 0 01-1.764-.44l-.115-.04a.563.563 0 01-.373-.487l-.01-.121a3.75 3.75 0 013.57-4.047zM20.226 19.389a8.287 8.287 0 00-1.308-5.135 3.75 3.75 0 013.57 4.047l-.01.121a.563.563 0 01-.373.486l-.115.04c-.567.2-1.156.349-1.764.441z" />
                    </svg>
                  </div>
                  <h4>Community</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted Customers Section */}
          <div className="section trusted-customers-section">
            <div className="section-header">
              <h2>Our Trusted Customers</h2>
            </div>
            <div className="customers-content">
              <p className="customers-intro">
                We're proud to serve a diverse range of businesses across
                multiple industries, providing reliable LPG solutions to meet
                their unique energy needs.
              </p>
              <div className="customers-ticker-container">
                <div className="customers-ticker">
                  {/* First set of customer logos */}
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Attock}
                        alt="Customer 1"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Burshane}
                        alt="Customer 2"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={FonGas}
                        alt="Customer 3"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={JJVL}
                        alt="Customer 4"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Parco}
                        alt="Customer 5"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Shell}
                        alt="Customer 6"
                        className="customer-logo"
                      />
                    </div>
                  </div>

                  {/* Duplicated set for seamless animation */}
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Attock}
                        alt="Customer 1"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Burshane}
                        alt="Customer 2"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={FonGas}
                        alt="Customer 3"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={JJVL}
                        alt="Customer 4"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Parco}
                        alt="Customer 5"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                  <div className="customer-item">
                    <div className="customer-logo-container">
                      <img
                        src={Shell}
                        alt="Customer 6"
                        className="customer-logo"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="section contact-section">
            <div className="section-header">
              <div className="decorative-line"></div>
              <h2>Contact Information</h2>
            </div>
            <div className="contact-content">
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h4>Email</h4>
                    <a href="mailto:coordination@msb.com.pk">
                      coordination@msb.com.pk
                    </a>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="contact-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h4>Phone</h4>
                    <p>+92-51-8359276</p>
                  </div>
                </div>
              </div>

              <div className="map-placeholder">
                <div className="map-overlay">
                  <h4>Visit Our Headquarters</h4>
                  <p>
                    78-Al Razzaq Plaza First Floor <br />
                    Near Domino's Pizza Commercial Area Chaklala Scheme 3,
                    Rawalpindi, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
