import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logisticlogo from "../assets/White logo.png";
import "../App.css";
import {
  FaFacebookF as FbIcon,
  FaTwitter as TwIcon,
  FaLinkedinIn as LiIcon,
  FaInstagram as IgIcon,
} from "react-icons/fa";

const styles = `
  .footer { background: #0A2239; color: #fff; padding: 3rem 2rem; }
  .footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px,1fr)); gap: 2rem; max-width: 1200px; margin: auto; }
  .logo-row img { width: 150px; }
  .social-row { display: flex; gap: 1rem; margin-top: 1rem; }
  .social-btn { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; display: inline-flex; align-items: center; }
  .footer-col h4 { margin-bottom: 1rem; }
  .footer-col ul { list-style: none; padding: 0; }
  .footer-col li { margin-bottom: 0.5rem; }
  .footer-nav-btn { background: none; border: none; color: #ccc; cursor: pointer; font-size: 1rem; padding: 0; }
  .footer-nav-btn:hover { color: #f0b90b; }
  .no-link { color: #aaa; }
`;

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path, sectionId) => {
    // Already on the target page — scroll directly
    if (location.pathname === path) {
      if (path === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    // On a different page (e.g., /learn-more) — navigate via router.
    // HomePage.jsx will handle the smooth scroll automatically.
    navigate(path);
  };

  return (
    <>
      <style>{styles}</style>
      <footer className="footer">
        <div className="footer-grid">
          {/* Brand */}
          <div className="brand">
            <div className="logo-row">
              <img
                src={Logisticlogo}
                alt="MSB Petroleum Logo"
                className="logo-icon"
              />
            </div>
            <div className="social-row">
              <a
                href="https://www.facebook.com/p/MSB-Energy-Pakistan-Pvt-Ltd-100082330184313/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <FbIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/msb-energy-pakistan-private-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <LiIcon />
              </a>
              <button className="social-btn" aria-label="Twitter">
                <TwIcon />
              </button>
            </div>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <button
                  className="footer-nav-btn"
                  onClick={() => handleNav("/", "home")}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  className="footer-nav-btn"
                  onClick={() => handleNav("/about-us", "about-us")}
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  className="footer-nav-btn"
                  onClick={() => handleNav("/service", "service")}
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  className="footer-nav-btn"
                  onClick={() => handleNav("/contact", "contact")}
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li className="no-link">Fuel Tanker Transport</li>
              <li className="no-link">Safety &amp; Compliance</li>
              <li className="no-link">Real-Time Tracking</li>
              <li className="no-link">Fleet Management Tracking</li>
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
    </>
  );
}
