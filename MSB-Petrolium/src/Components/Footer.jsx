import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { useActiveSection } from "../context/ActiveSectionContext";
import Logisticlogo from "../assets/Petroleumlogo.png";

const Footer = () => {
  const { setActiveSection } = useActiveSection();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      window.history.replaceState(null, "", `/#${encodeURIComponent(id)}`);
    }
  };

  const companyLinks = [
    { label: "Home", id: "Home" },
    { label: "About Us", id: "About Us" }, // was "About"
    { label: "Services", id: "Service" }, // was "Services"
    { label: "Products", id: "Products" }, // was "Product"
  ];

  const serviceItems = ["Petroleum Supply", "Logistics", "Energy Solution's"];

  const socialIcons = [
    {
      icon: FaFacebook,
      href: "https://www.facebook.com/p/MSB-Energy-Pakistan-Pvt-Ltd-100082330184313/",
    },
    { icon: FaTwitter, href: "#" },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/company/msb-energy-pakistan-private-limited/",
    },
  ];

  return (
    <footer className="bg-[#0f1f35] text-white py-14 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Col 1 — Logo + Description + Socials */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <img
              src={Logisticlogo}
              alt="MSB Logo"
              className="h-14 w-auto object-contain"
            />
          </div>

          <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-xs">
            Feel free to call us in working hours Mon - Fri.
            <br />
            Our team will be happy to help answer your queries
          </p>

          <div className="flex gap-3">
            {socialIcons.map((social, i) => {
              const Icon = social.icon;
              return (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#1e2e45] flex items-center justify-center hover:bg-[#2a3f5f] transition-colors duration-200"
                >
                  <Icon size={15} className="text-gray-300" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Col 2 — Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-6 text-white">Company</h3>
          <ul className="flex flex-col gap-4">
            {companyLinks.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className="text-gray-300 text-sm hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer p-0"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div>
          <h3 className="text-lg font-semibold mb-6 text-white">Services</h3>
          <ul className="flex flex-col gap-4">
            {serviceItems.map((item) => (
              <li key={item} className="text-gray-300 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#1e2e45] text-center">
        <p className="text-gray-400 text-xs">
          © {new Date().getFullYear()} MSB Petroleum. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
