import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "../App.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What services does MSB Energy Group provide?",
      answer:
        "MSB Energy Group provides a comprehensive range of energy solutions including petroleum supply and distribution, LPG (Liquefied Petroleum Gas) services, logistics and transportation, energy trading, and storage infrastructure. Our subsidiaries include MSB Energy, MSB Logistics, MSB Petroleum, and Econ LPG, each specializing in specific aspects of the energy sector across Pakistan.",
    },
    {
      question: "Is MSB Energy licensed by OGRA?",
      answer:
        "Yes, MSB Energy Pakistan Private Limited is fully licensed and approved by the Oil and Gas Regulatory Authority (OGRA) as well as the Pakistan Explosives Department. We operate under strict regulatory compliance to ensure safe, reliable, and legal energy distribution throughout Pakistan.",
    },
    {
      question: "How can I place an order for LPG or petroleum products?",
      answer:
        "You can place an order by contacting our sales team through the contact form on our website, calling our helpline at +92-51-835-9276, or emailing us at info@msbenergy.com. For bulk commercial orders, our team will guide you through the contract and delivery scheduling process.",
    },
    {
      question: "What areas do you cover for delivery?",
      answer:
        "MSB Energy Group operates across Pakistan with a network of 2 terminals, 9 LPG depots, and 5 LPG bowsers. Our logistics division (MSB Logistics) ensures reliable transportation and timely delivery to commercial, industrial, and retail customers nationwide.",
    },
    {
      question: "Do you provide LPG filling station equipment?",
      answer:
        "Yes, we supply a wide range of LPG equipment and machinery including LPG filling stations, cylinders, pumps, zone piping systems, and LPG dispensing machines. All equipment meets OGRA safety standards and international quality certifications.",
    },
    {
      question: "What safety measures does MSB Energy follow?",
      answer:
        "Safety is our top priority. We follow OGRA standards, Pakistan Explosives Department regulations, and international safety protocols. Our operations include regular safety audits, trained personnel, certified transportation vehicles, and compliant storage facilities to ensure the highest level of safety for our customers and communities.",
    },
    {
      question: "How do I become a distributor or partner?",
      answer:
        "We welcome partnership inquiries from potential distributors, vendors, and corporate clients. Please reach out via our Contact Us page or email coordination@msb.com.pk with your business details and proposal. Our business development team will review your application and respond within 5-7 business days.",
    },
    {
      question: "What are your payment terms?",
      answer:
        "Payment terms vary based on order type and client relationship. Standard orders typically require advance payment or partial deposit. For established corporate clients, we offer negotiated credit terms as per signed agreements. All payments are accepted in Pakistani Rupees (PKR) via bank transfer or approved payment methods.",
    },
    {
      question: "How can I track my delivery?",
      answer:
        "Once your order is dispatched, our logistics team provides a tracking reference and estimated delivery timeline. For large shipments, you can contact MSB Logistics directly or reach our coordination team at coordination@msb.com.pk for real-time updates on your delivery status.",
    },
    {
      question: "What should I do in case of an LPG emergency?",
      answer:
        "In case of an LPG leak or emergency: (1) Do not ignite any flame or operate electrical switches. (2) Evacuate the area immediately. (3) Call our 24/7 emergency hotline or local fire services. (4) Ventilate the area if safe to do so. For detailed safety guidelines, please refer to the safety documentation provided with your LPG equipment or contact our support team.",
    },
    {
      question: "Do you offer renewable or sustainable energy solutions?",
      answer:
        "MSB Energy Group is actively investing in future expansion toward renewable and sustainable energy solutions. While our current core services focus on petroleum and LPG, we are committed to innovation and exploring cleaner energy alternatives as part of our long-term growth strategy.",
    },
    {
      question: "How do I update my contact or business information?",
      answer:
        "To update your registered contact or business details, please email our coordination team at coordination@msb.com.pk with your registered business name, previous details, and the updated information. For security purposes, we may verify your identity before processing the update.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>FAQ | MSB Energy Group</title>
        <meta
          name="description"
          content="Frequently Asked Questions about MSB Energy Group's petroleum, LPG, logistics services, safety standards, and operations across Pakistan."
        />
        <link rel="canonical" href="https://www.msbenergy.com/faq" />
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
              <span className="terms-label-text">SUPPORT</span>
            </div>
            <h1 className="terms-hero-title">Frequently Asked Questions</h1>
            <p className="terms-hero-subtitle">
              Everything you need to know about MSB Energy Group
            </p>
          </div>
        </div>

        {/* FAQ Content */}
        <div className="terms-content-wrapper">
          <div className="faq-intro">
            <p>
              Find answers to common questions about our{" "}
              <strong>petroleum supply</strong>, <strong>LPG services</strong>,{" "}
              <strong>logistics operations</strong>, and{" "}
              <strong>safety standards</strong>. If you cannot find what you are
              looking for, feel free to reach out to our team directly.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${openIndex === index ? "open" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggle(index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <span className="faq-icon">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line
                        x1="12"
                        y1="5"
                        x2="12"
                        y2="19"
                        className="faq-line-v"
                      />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div
                  className="faq-answer-wrapper"
                  style={{
                    maxHeight: openIndex === index ? "500px" : "0px",
                    opacity: openIndex === index ? 1 : 0,
                  }}
                >
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="terms-contact-cta">
            <div className="terms-cta-content">
              <h3>Still Have Questions?</h3>
              <p>
                Our support team is available to assist you with any inquiries
                about our services, partnerships, or operations.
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

export default FAQ;
