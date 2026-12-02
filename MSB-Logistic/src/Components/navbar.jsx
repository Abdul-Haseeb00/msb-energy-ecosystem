import React, { useEffect, useState, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logisticlogo from "../assets/Logistic logo.png";

const SECTIONS = [
  { label: "Home", id: "home", path: "/" },
  { label: "About Us", id: "about-us", path: "/about-us" },
  { label: "Service", id: "service", path: "/service" },
  { label: "Works", id: "works", path: "/works" },
  { label: "Contact", id: "contact", path: "/contact" },
];

const normalize = (p) => (p.endsWith("/") && p !== "/" ? p.slice(0, -1) : p);

const Navbar = () => {
  const location = useLocation();
  const currentPath = normalize(location.pathname);
  const [liveActiveId, setLiveActiveId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = (e) => setLiveActiveId(e.detail);
    window.addEventListener("nav:active-section", handler);
    return () => window.removeEventListener("nav:active-section", handler);
  }, []);

  useEffect(() => {
    setLiveActiveId(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const resolvedActiveId =
    liveActiveId && SECTIONS.some((s) => s.id === liveActiveId)
      ? liveActiveId
      : SECTIONS.find((s) => normalize(s.path) === currentPath)?.id || "home";

  const handleClick = useCallback(
    (e, path, id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (currentPath === normalize(path)) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setMobileMenuOpen(false);
    },
    [currentPath],
  );

  const isActive = (id) => resolvedActiveId === id;
  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((p) => !p), []);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-14 md:h-16 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0" style={{ marginLeft: "2.5rem" }}>
            <Link to="/">
              <img
                src={Logisticlogo}
                alt="MSB Logistics"
                className="h-8 md:h-10 w-auto object-contain transition-transform duration-200 hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10 flex-1 justify-center">
            {SECTIONS.filter((s) => s.id !== "contact").map(
              ({ label, id, path }) => (
                <Link
                  key={id}
                  to={path}
                  onClick={(e) => handleClick(e, path, id)}
                  className={`relative py-1 text-sm lg:text-base tracking-wide transition-all duration-200 whitespace-nowrap ${
                    isActive(id)
                      ? "text-[#0f1f3d] font-semibold"
                      : "text-gray-600 hover:text-[#0f1f3d] font-medium"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#0f1f3d] transition-all duration-300 rounded-full ${
                      isActive(id) ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              ),
            )}
          </div>

          {/* Desktop CTA */}
          <div
            className="hidden md:block flex-shrink-0"
            style={{ marginRight: "2.5rem" }}
          >
            <Link
              to="/contact"
              onClick={(e) => handleClick(e, "/contact", "contact")}
              className={`!inline-flex !items-center !justify-center !px-7 !py-2.5 !rounded-full !text-sm !font-bold !tracking-wide !transition-all !duration-300 !shadow-lg hover:!shadow-xl hover:!-translate-y-0.5 active:!translate-y-0 ${
                isActive("contact")
                  ? "!bg-[#0f1f3d] !text-white !ring-2 !ring-blue-300"
                  : "!bg-[#00488C] hover:!bg-[#003366] !text-white"
              }`}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden flex-1 justify-end">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-gray-600 hover:text-[#0f1f3d] hover:bg-gray-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={2} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu — ALL GAPS & PADDING WITH ! */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-[28rem] opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2"
        }`}
      >
        <div className="!px-4 !py-5 !space-y-3">
          {SECTIONS.filter((s) => s.id !== "contact").map(
            ({ label, id, path }) => (
              <Link
                key={id}
                to={path}
                onClick={(e) => handleClick(e, path, id)}
                className={`!block !px-4 !py-3 rounded-lg text-base transition-all duration-200 ${
                  isActive(id)
                    ? "bg-blue-50 text-[#0f1f3d] font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#0f1f3d] font-medium"
                }`}
              >
                {label}
              </Link>
            ),
          )}

          {/* Mobile CTA */}
          <div className="!pt-2">
            <Link
              to="/contact"
              onClick={(e) => handleClick(e, "/contact", "contact")}
              className={`!flex !items-center !justify-center !w-full !px-6 !py-3.5 !rounded-full !text-base !font-bold !tracking-wide !transition-all !duration-300 !shadow-md active:!scale-[0.98] ${
                isActive("contact")
                  ? "!bg-[#0f1f3d] !text-white !ring-2 !ring-blue-200"
                  : "!bg-[#00488C] hover:!bg-[#003366] !text-white"
              }`}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-14 bg-black/20 backdrop-blur-sm z-[-1]"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
