import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "../App.css";

const PrivacyPolicy = () => {
  const sections = [
    {
      id: "01",
      title: "Information We Collect",
      body: [
        { text: "We may collect the following types of information:" },
        {
          heading: "Personal Information",
          items: [
            "Full name",
            "Phone number",
            "Email address",
            "Company name",
            "Billing or business address",
            "Any information submitted through contact or inquiry forms",
          ],
        },
        {
          heading: "Technical Information",
          items: [
            "IP address",
            "Browser type and version",
            "Device information",
            "Website usage data",
            "Cookies and analytics information",
          ],
        },
        {
          heading: "Business Information",
          items: [
            "Business registration details",
            "Tax-related information",
            "Logistics and delivery information",
            "Transaction records",
          ],
        },
      ],
    },
    {
      id: "02",
      title: "How We Use Your Information",
      body: [
        {
          items: [
            "Respond to inquiries and customer support requests",
            "Provide LPG, petroleum, logistics, and energy-related services",
            "Process orders and business transactions",
            "Improve website functionality and customer experience",
            "Send service updates, notices, or promotional communications",
            "Maintain operational security and fraud prevention",
            "Comply with legal and regulatory obligations",
          ],
        },
      ],
    },
    {
      id: "03",
      title: "Cookies and Tracking Technologies",
      body: [
        { text: "Our website may use cookies and similar technologies to:" },
        {
          items: [
            "Improve website performance",
            "Analyze visitor traffic",
            "Remember user preferences",
            "Enhance browsing experience",
          ],
        },
        {
          text: "Users may disable cookies through browser settings; however, some website features may not function properly.",
        },
      ],
    },
    {
      id: "04",
      title: "Information Sharing and Disclosure",
      body: [
        {
          text: "We do not sell or rent personal information to third parties.",
        },
        { text: "We may share information with:" },
        {
          items: [
            "Authorized employees and departments",
            "Logistics and operational partners",
            "Government or regulatory authorities when legally required",
            "Service providers assisting in website hosting, analytics, or communication services",
          ],
        },
        {
          text: "All third parties are expected to maintain confidentiality and data security.",
        },
      ],
    },
    {
      id: "05",
      title: "Data Security",
      body: [
        {
          text: "We implement reasonable technical and organizational measures to protect personal information against:",
        },
        {
          items: [
            "Unauthorized access",
            "Data misuse",
            "Loss or destruction",
            "Alteration or disclosure",
          ],
        },
        {
          text: "While we strive to protect your information, no online transmission or storage system can be guaranteed as completely secure.",
        },
      ],
    },
    {
      id: "06",
      title: "Third-Party Links",
      body: [
        {
          text: "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices, policies, or content of external websites.",
        },
      ],
    },
    {
      id: "07",
      title: "Data Retention",
      body: [
        {
          text: "We retain personal and business information only for as long as necessary to:",
        },
        {
          items: [
            "Fulfill operational and contractual purposes",
            "Comply with legal obligations",
            "Resolve disputes",
            "Enforce company policies",
          ],
        },
      ],
    },
    {
      id: "08",
      title: "Your Rights",
      body: [
        { text: "Depending on applicable laws, users may have the right to:" },
        {
          items: [
            "Request access to personal data",
            "Request correction of inaccurate information",
            "Request deletion of personal information",
            "Withdraw consent for marketing communications",
          ],
        },
        {
          text: "Requests may be submitted through our contact details below.",
        },
      ],
    },
    {
      id: "09",
      title: "Children's Privacy",
      body: [
        {
          text: "Our services and website are not intended for children under the age of 13. We do not knowingly collect personal information from minors.",
        },
      ],
    },
    {
      id: "10",
      title: "Changes to This Privacy Policy",
      body: [
        {
          text: "MSB Energy Pakistan Private Limited reserves the right to update or modify this Privacy Policy at any time. Changes will be posted on this page with an updated effective date.",
        },
      ],
    },
    {
      id: "11",
      title: "Contact Information",
      body: [
        {
          text: "For any questions regarding this Privacy Policy or data practices, please contact us:",
        },
      ],
      contact: true,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Policy | MSB Energy Group</title>
        <meta
          name="description"
          content="MSB Energy Privacy Policy. Learn how we collect, use, and protect your personal and business information."
        />
        <link rel="canonical" href="https://www.msbenergy.com/privacy-policy" />
      </Helmet>

      <div className="terms-page-container">
        {/* Hero Section */}
        <div className="terms-hero-section">
          <div className="terms-hero-overlay"></div>
          <div className="terms-hero-content">
            <div className="terms-label">
              <div className="terms-label-icon">
                <div className="terms-label-dot"></div>
              </div>
              <span className="terms-label-text">LEGAL</span>
            </div>
            <h1 className="terms-hero-title">Privacy Policy</h1>
            <p className="terms-hero-subtitle">
              MSB Energy Pakistan Private Limited
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="terms-content-wrapper">
          <div className="terms-last-updated">
            <span className="terms-date-badge">
              Effective Date: May 13, 2026
            </span>
          </div>

          <div className="terms-intro">
            <p>
              Welcome to <strong>MSB Energy</strong>. At MSB Energy Pakistan
              Private Limited, we value the privacy and security of our
              customers, partners, distributors, and website visitors. This
              Privacy Policy explains how we collect, use, disclose, and protect
              your information when you use our website, products, and services.
            </p>
          </div>

          <div className="terms-sections-grid">
            {sections.map((section) => (
              <div key={section.id} className="terms-section-card">
                <div className="terms-section-header">
                  <div className="terms-section-number-wrapper">
                    <span className="terms-section-number">{section.id}</span>
                    <div className="terms-section-line"></div>
                  </div>
                  <h2 className="terms-section-title">{section.title}</h2>
                </div>
                <div className="terms-section-body">
                  {section.body.map((block, idx) => {
                    if (block.items) {
                      return (
                        <div key={idx} className="privacy-block">
                          {block.heading && (
                            <h4 className="privacy-block-heading">
                              {block.heading}
                            </h4>
                          )}
                          <ul className="privacy-list">
                            {block.items.map((item, i) => (
                              <li key={i} className="privacy-list-item">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    return (
                      <p key={idx} className="terms-paragraph">
                        {block.text}
                      </p>
                    );
                  })}

                  {section.contact && (
                    <div className="privacy-contact-block">
                      <div className="privacy-contact-item">
                        <span className="privacy-contact-label">Address:</span>
                        <span className="privacy-contact-value">
                          78 Al-Razzaq Plaza, First Floor, Near Domino's Pizza,
                          Commercial Area, Chaklala Scheme-3, Rawalpindi,
                          Pakistan
                        </span>
                      </div>
                      <div className="privacy-contact-item">
                        <span className="privacy-contact-label">Phone:</span>
                        <span className="privacy-contact-value">
                          +92-51-835-9276
                        </span>
                      </div>
                      <div className="privacy-contact-item">
                        <span className="privacy-contact-label">Email:</span>
                        <span className="privacy-contact-value">
                          info@msbenergy.com
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="terms-contact-cta">
            <div className="terms-cta-content">
              <h3>Questions About Your Privacy?</h3>
              <p>
                If you have any concerns about how we handle your data, our team
                is here to help.
              </p>
              <Link
                to="/"
                state={{ scrollTo: "contact" }}
                className="terms-cta-button"
              >
                Contact Us <span className="terms-cta-arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
