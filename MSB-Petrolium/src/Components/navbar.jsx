import React from "react";
import { Link } from "react-router-dom";
import { useActiveSection } from "../context/ActiveSectionContext";
import Logisticlogo from "../assets/Petroleumlogo.png";

const Navbar = () => {
  const { activeSection, setActiveSection } = useActiveSection();

  const navLinks = [
    { label: "Home", id: "Home" },
    { label: "About Us", id: "About Us" },
    { label: "Services", id: "Service" },
    { label: "Products", id: "Products" },
  ];

  const scrollToSection = (id) => {
    if (id === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("Home");
      window.history.replaceState(null, "", "/");
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      window.history.replaceState(null, "", `/#${encodeURIComponent(id)}`);
    }
  };

  const handleLogoClick = () => {
    setActiveSection("Home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-14 md:h-16 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0" style={{ marginLeft: "2.5rem" }}>
            <Link to="/" onClick={handleLogoClick} className="block">
              <img
                src={Logisticlogo}
                alt="MSB Logistics"
                className="h-8 md:h-10 w-auto object-contain transition-transform duration-200 hover:scale-105"
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10 flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative py-1 text-sm lg:text-base tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[#0f1f3d] font-semibold"
                      : "text-gray-600 hover:text-[#0f1f3d] font-medium"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#0f1f3d] transition-all duration-300 rounded-full ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Contact Button */}
          <div className="flex-shrink-0 mr-4 md:mr-6">
            <button
              onClick={() => scrollToSection("Contact")}
              className={`inline-block px-4 py-1.5 cursor-pointer rounded-lg text-xs md:text-sm font-semibold tracking-wide transition-all duration-200 shadow-sm whitespace-nowrap ${
                activeSection === "Contact"
                  ? "bg-[#0f1f3d] text-white ring-2 ring-blue-100"
                  : "bg-[#00488C] hover:bg-[#0f1f3d] text-white hover:shadow-md"
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
