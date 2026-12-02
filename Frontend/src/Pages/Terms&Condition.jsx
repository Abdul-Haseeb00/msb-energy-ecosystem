import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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
        <link rel="canonical" href="https://www.msbenergy.com/terms-and-conditions" />
      </Helmet>

      <div className="font-sans text-gray-700">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#0e2a47] to-[#00459e] text-white py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 560"
              preserveAspectRatio="none"
              className="w-full h-full object-cover"
            >
              <path d="M1440 0L911.87 0L1440 112.63z" fill="white" opacity="0.1" />
              <path d="M911.87 0L1440 112.63L1440 174.74L890.38 0z" fill="white" opacity="0.075" />
              <path d="M890.38 0L1440 174.74L1440 328.39L717.89 0z" fill="white" opacity="0.05" />
              <path d="M717.89 0L1440 328.39L1440 359.42L292.14 0z" fill="white" opacity="0.025" />
              <path d="M0 560L77.98 560L0 390.51z" fill="black" opacity="0.1" />
              <path d="M0 390.51L77.98 560L154.23 560L0 377.33z" fill="black" opacity="0.075" />
              <path d="M0 377.33L154.23 560L714.93 560L0 345.92z" fill="black" opacity="0.05" />
              <path d="M0 345.92L714.93 560L1074.76 560L0 200.91z" fill="black" opacity="0.025" />
            </svg>
          </div>
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span className="text-xs font-semibold tracking-widest uppercase">Legal</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Terms & Conditions</h1>
            <p className="text-lg text-white/80 font-light">MSB Energy Pakistan Private Limited</p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          {/* Last Updated */}
          <div className="text-center mb-8">
            <span className="inline-block bg-gray-100 text-gray-600 rounded-full px-4 py-1.5 text-sm font-medium">
              Last Updated: May 13, 2026
            </span>
          </div>

          {/* Introduction */}
          <div className="prose max-w-none mb-12 text-gray-600 leading-relaxed text-lg">
            <p>
              Welcome to the official website of <strong>MSB Energy Group</strong>. These Terms and Conditions govern your use of our website and the energy, petroleum, LPG, and logistics services we provide across Pakistan. Please read them carefully before engaging with our platform or services.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section) => (
              <div
                key={section.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {section.id}
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
                </div>
                <div className="text-gray-600 space-y-3">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 text-center shadow-sm border border-orange-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Questions About Our Terms?</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              If you have any questions or concerns regarding these Terms and Conditions, please contact our legal team.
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

export default TermsAndConditions;