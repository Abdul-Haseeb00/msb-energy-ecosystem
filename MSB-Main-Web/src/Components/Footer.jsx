import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import MSBLogo from "../assets/MSB-Logo.png";
import "../App.css";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const quickLinks = [
    { label: "Home", sectionId: "home" },
    { label: "About Us", sectionId: "about" },
    { label: "Service", sectionId: "service" },
    { label: "Product", sectionId: "product" },
    { label: "Contact Us", sectionId: "contact" },
  ];

  const securityLinks = [
    { label: "Terms & Conditions", path: "/terms-and-conditions" },
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "FAQ", path: "/faq" },
  ];

  const scrollToElement = (elementId, behavior = "smooth") => {
    const element = document.getElementById(elementId);
    if (element) {
      const offset = 70;
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior });
    }
  };

  const handleNavigation = (sectionId) => {
    if (location.pathname === "/") {
      scrollToElement(sectionId);
      return;
    }
    navigate("/", { state: { scrollTo: sectionId } });
  };

  return (
    <footer className="msb-footer">
      <div className="msb-footer-container">
        {/* Company Info Section */}
        <div className="msb-footer-company">
          <div className="msb-footer-logo">
            <img
              src={MSBLogo}
              alt="MSB Energy Pakistan"
              className="msb-footer-logo-img"
            />
          </div>
          <h3 className="msb-footer-company-name">MSB Energy Pakistan</h3>
          <p className="msb-footer-company-desc">
            We are committed to providing personalized industrial solutions.
          </p>
          <div className="msb-footer-social">
            <a
              href="#facebook"
              aria-label="Facebook"
              onClick={(e) => e.preventDefault()}
              className="msb-footer-social-link"
            >
              <svg
                className="msb-footer-social-icon"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="#email"
              aria-label="Email"
              onClick={(e) => e.preventDefault()}
              className="msb-footer-social-link"
            >
              <svg
                className="msb-footer-social-icon"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="msb-footer-links">
          <h4 className="msb-footer-links-title">Quick Links</h4>
          <ul className="msb-footer-links-list">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavigation(link.sectionId)}
                  className="msb-footer-link-button"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Security Section */}
        <div className="msb-footer-links">
          <h4 className="msb-footer-links-title">Security</h4>
          <ul className="msb-footer-links-list">
            {securityLinks.map((link, index) => (
              <li key={index}>
                {link.path ? (
                  <button
                    onClick={() => navigate(link.path)}
                    className="msb-footer-link-button"
                  >
                    {link.label}
                  </button>
                ) : (
                  <button
                    onClick={() => handleNavigation(link.sectionId)}
                    className="msb-footer-link-button"
                  >
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="msb-footer-links">
          <h4 className="msb-footer-links-title">Contact</h4>
          <ul className="msb-footer-links-list">
            <li className="msb-footer-contact-item">+92 300 1234567</li>
            <li className="msb-footer-contact-item">info@msbenergy.pk</li>
            <li className="msb-footer-contact-item">
              78-Al-Razzaq Plaza, First Floor, Near Dominos Pizza, Commercial
              Area, Rawalpindi, Pakistan
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="msb-footer-copyright">
        <p>Copyright © 2026 All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
