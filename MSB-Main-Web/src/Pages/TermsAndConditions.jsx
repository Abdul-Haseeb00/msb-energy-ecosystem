import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "../App.css";

const TermsAndConditions = () => {
  const sections = [
    {
      id: "01",
      title: "Acceptance of Terms",
      content: [
        "By accessing, browsing, or using this website and any services offered by MSB Energy Group (including MSB Energy, MSB Logistics, MSB Petroleum, and Econ LPG), you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.",
        "If you do not agree with any part of these terms, please discontinue use of our website and services immediately. Your continued use constitutes acceptance of any updates or modifications to these terms.",
      ],
    },
    {
      id: "02",
      title: "Company Information",
      content: [
        "MSB Energy Pakistan Private Limited is a licensed energy company registered under the laws of Pakistan, approved by the Oil and Gas Regulatory Authority (OGRA) and the Explosives Department.",
        "Our registered office is located at 78-Al-Razzaq Plaza, First Floor, Near Dominos Pizza, Commercial Area, Rawalpindi, Pakistan. For any inquiries, contact us at info@msbenergy.com or +92 300 1234567.",
      ],
    },
    {
      id: "03",
      title: "Services & Products",
      content: [
        "MSB Group provides petroleum supply, LPG distribution, logistics and transportation, energy trading, and related infrastructure services across Pakistan.",
        "All product descriptions, specifications, and pricing displayed on this website are subject to change without prior notice. We reserve the right to modify or discontinue any service or product at our discretion.",
        "LPG products, petroleum supplies, and logistics services are subject to availability, regulatory approvals, and safety compliance requirements.",
      ],
    },
    {
      id: "04",
      title: "User Responsibilities",
      content: [
        "Users must provide accurate and complete information when submitting inquiries, requests, or orders through our platform.",
        "You agree not to misuse our website, interfere with its operations, or attempt to gain unauthorized access to any systems or data.",
        "For hazardous materials and LPG services, users must comply with all safety protocols, storage regulations, and handling guidelines as mandated by OGRA and relevant Pakistani authorities.",
      ],
    },
    {
      id: "05",
      title: "Pricing & Payments",
      content: [
        "All prices are quoted in Pakistani Rupees (PKR) unless otherwise stated. Prices are exclusive of applicable taxes, duties, and transportation charges unless explicitly included.",
        "Payment terms shall be as agreed upon in individual contracts or purchase orders. MSB Group reserves the right to require advance payment or security deposits for bulk orders.",
        "Late payments may incur service charges or interest as permitted under Pakistani commercial law.",
      ],
    },
    {
      id: "06",
      title: "Delivery & Logistics",
      content: [
        "Delivery timelines are estimates based on availability, route conditions, and regulatory clearances. MSB Logistics operates under separate terms for transportation services.",
        "Risk of loss or damage to products passes to the buyer upon delivery and signed acceptance, unless otherwise agreed in writing.",
        "Force majeure events including fuel shortages, regulatory changes, road conditions, or natural disasters may delay deliveries without liability to MSB Group.",
      ],
    },
    {
      id: "07",
      title: "Safety & Regulatory Compliance",
      content: [
        "All LPG, petroleum, and energy infrastructure services comply with OGRA standards, Pakistan Explosives Department regulations, and international safety protocols.",
        "Customers are responsible for ensuring their facilities meet safety standards for storage and handling of hazardous materials purchased from MSB Group.",
        "We reserve the right to refuse service or delivery to locations that fail to meet required safety and compliance standards.",
      ],
    },
    {
      id: "08",
      title: "Intellectual Property",
      content: [
        "All content on this website—including logos, branding, text, images, graphics, and software—is the intellectual property of MSB Energy Group and is protected under Pakistani copyright and trademark laws.",
        "Unauthorized reproduction, distribution, or modification of any content is strictly prohibited without prior written consent from MSB Energy Group.",
      ],
    },
    {
      id: "09",
      title: "Limitation of Liability",
      content: [
        "MSB Energy Group shall not be liable for any indirect, incidental, consequential, or punitive damages arising from the use of our services or website.",
        "Our total liability for any claim shall not exceed the amount paid by the customer for the specific service or product giving rise to the claim.",
        "We do not guarantee uninterrupted access to our website or services and are not responsible for technical failures beyond our reasonable control.",
      ],
    },
    {
      id: "10",
      title: "Force Majeure",
      content: [
        "Neither party shall be held liable for failure or delay in performance due to circumstances beyond reasonable control, including but not limited to acts of government, natural disasters, strikes, fuel shortages, or infrastructure failures.",
      ],
    },
    {
      id: "11",
      title: "Governing Law & Jurisdiction",
      content: [
        "These Terms and Conditions shall be governed by and construed in accordance with the laws of the Islamic Republic of Pakistan.",
        "Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Rawalpindi, Pakistan.",
      ],
    },
    {
      id: "12",
      title: "Amendments",
      content: [
        "MSB Energy Group reserves the right to update or modify these Terms and Conditions at any time without prior notice. Changes take effect immediately upon posting.",
        "It is the user's responsibility to review these terms periodically. Continued use of our services after changes constitutes acceptance of the revised terms.",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Terms & Conditions | MSB Energy Group</title>
        <meta
          name="description"
          content="Read the Terms and Conditions for MSB Energy Pakistan Private Limited. Learn about our policies for petroleum, LPG, and logistics services."
        />
        <link
          rel="canonical"
          href="https://www.msbenergy.com/terms-and-conditions"
        />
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
            <h1 className="terms-hero-title">Terms & Conditions</h1>
            <p className="terms-hero-subtitle">
              MSB Energy Pakistan Private Limited
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="terms-content-wrapper">
          <div className="terms-last-updated">
            <span className="terms-date-badge">Last Updated: May 13, 2026</span>
          </div>

          <div className="terms-intro">
            <p>
              Welcome to the official website of{" "}
              <strong>MSB Energy Group</strong>. These Terms and Conditions
              govern your use of our website and the energy, petroleum, LPG, and
              logistics services we provide across Pakistan. Please read them
              carefully before engaging with our platform or services.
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
                  {section.content.map((paragraph, idx) => (
                    <p key={idx} className="terms-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="terms-contact-cta">
            <div className="terms-cta-content">
              <h3>Questions About Our Terms?</h3>
              <p>
                If you have any questions or concerns regarding these Terms and
                Conditions, please contact our legal team.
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

export default TermsAndConditions;
