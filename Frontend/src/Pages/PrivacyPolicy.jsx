import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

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

      <div className="font-sans text-gray-700">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#0e2a47] to-[#00459e] text-white py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 560" preserveAspectRatio="none" className="w-full h-full object-cover">
              <path d="M1440 0L911.87 0L1440 112.63z" fill="white" opacity="0.1"/>
              <path d="M911.87 0L1440 112.63L1440 174.74L890.38 0z" fill="white" opacity="0.075"/>
              {/* ... other paths similar to original ... */}
            </svg>
          </div>
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span className="text-xs font-semibold tracking-widest uppercase">Legal</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Privacy Policy</h1>
            <p className="text-lg text-white/80 font-light">MSB Energy Pakistan Private Limited</p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          {/* Effective Date */}
          <div className="text-center mb-8">
            <span className="inline-block bg-gray-100 text-gray-600 rounded-full px-4 py-1.5 text-sm font-medium">
              Effective Date: May 13, 2026
            </span>
          </div>

          {/* Introduction */}
          <div className="prose max-w-none mb-12 text-gray-600 leading-relaxed">
            <p>
              Welcome to <strong>MSB Energy</strong>. At MSB Energy Pakistan Private Limited, we value the privacy and security of our customers, partners, distributors, and website visitors. This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our website, products, and services.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {section.id}
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
                </div>
                <div className="text-gray-600 space-y-3">
                  {section.body.map((block, idx) => {
                    if (block.items) {
                      return (
                        <div key={idx} className="space-y-2">
                          {block.heading && (
                            <h4 className="font-semibold text-gray-800 mt-2">{block.heading}</h4>
                          )}
                          <ul className="list-disc pl-5 space-y-1 text-gray-600">
                            {block.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    return <p key={idx}>{block.text}</p>;
                  })}

                  {/* Contact block for Section 11 */}
                  {section.contact && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-2">
                      <div className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="font-semibold text-gray-800 w-24 shrink-0">Address:</span>
                        <span className="text-gray-600">
                          78 Al-Razzaq Plaza, First Floor, Near Domino's Pizza, Commercial Area, Chaklala Scheme-3, Rawalpindi, Pakistan
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="font-semibold text-gray-800 w-24 shrink-0">Phone:</span>
                        <span className="text-gray-600">+92-51-835-9276</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="font-semibold text-gray-800 w-24 shrink-0">Email:</span>
                        <a href="mailto:info@msbenergy.com" className="text-orange-600 hover:underline">info@msbenergy.com</a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 text-center shadow-sm border border-orange-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Questions About Your Privacy?</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              If you have any concerns about how we handle your data, our team is here to help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-md shadow-orange-200"
            >
              Contact Us
              <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;