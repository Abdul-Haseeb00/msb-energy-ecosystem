import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MSBLogo from "../assets/MSB-Logo.png";
import "../App.css";

const ROUTE_TO_ACTIVE_LINK = {
  "/": "home",
  "/learn-more": "about",
  "/about": "about",
  "/service": "service",
  "/product": "product",
  "/contact": "contact",
};

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const [activeLink, setActiveLink] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      const newActive = ROUTE_TO_ACTIVE_LINK[location.pathname] || "home";
      setActiveLink(newActive);
    }
  }, [location.pathname, isHomePage]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isHomePage) return;
    const sections = ["home", "about", "service", "product", "contact"];
    const offset = 90;
    const handleScroll = () => {
      if (isScrollingRef.current) return;
      let currentSection = "";
      const scrollPosition = window.scrollY + offset;
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            currentSection = sectionId;
            break;
          }
        }
      }
      if (
        !currentSection &&
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 10
      ) {
        currentSection = sections[sections.length - 1];
      }
      if (currentSection && currentSection !== activeLink) {
        setActiveLink(currentSection);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeLink, isHomePage]);

  useEffect(() => {
    if (!isHomePage) return;
    const currentHash = window.location.hash.slice(1);
    if (activeLink && currentHash !== activeLink && !isScrollingRef.current) {
      window.history.replaceState(null, "", `#${activeLink}`);
    }
  }, [activeLink, isHomePage]);

  useEffect(() => {
    if (!isHomePage) return;
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          isScrollingRef.current = true;
          const offset = 80;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
          setActiveLink(hash);
          const onScrollEnd = () => {
            isScrollingRef.current = false;
            window.removeEventListener("scrollend", onScrollEnd);
          };
          window.addEventListener("scrollend", onScrollEnd, { once: true });
          setTimeout(() => {
            isScrollingRef.current = false;
            window.removeEventListener("scrollend", onScrollEnd);
          }, 600);
        }
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [isHomePage]);

  const navLinks = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT US" },
    { id: "service", label: "SERVICE" },
    { id: "product", label: "PRODUCT" },
    { id: "contact", label: "CONTACT US" },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLinkClick = (linkId) => {
    setActiveLink(linkId);
    setIsMobileMenuOpen(false);
    if (linkId === "home") {
      if (isHomePage) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", "/");
      } else {
        navigate("/");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 100);
      }
      return;
    }
    if (isHomePage) {
      const element = document.getElementById(linkId);
      if (element) {
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        isScrollingRef.current = true;
        const offset = 80;
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
        window.history.pushState(null, "", `#${linkId}`);
        const onScrollEnd = () => {
          isScrollingRef.current = false;
          window.removeEventListener("scrollend", onScrollEnd);
        };
        window.addEventListener("scrollend", onScrollEnd, { once: true });
        scrollTimeoutRef.current = setTimeout(() => {
          isScrollingRef.current = false;
          window.removeEventListener("scrollend", onScrollEnd);
        }, 600);
      }
    } else {
      navigate("/", { state: { scrollTo: linkId } });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-14">
            {/* Logo — desktop margin-left only */}
            <div className="flex-shrink-0 nav-logo-desktop-margin">
              {" "}
              <Link
                to="/"
                onClick={() => {
                  setActiveLink("home");
                  setIsMobileMenuOpen(false);
                }}
                className="block"
              >
                <img src={MSBLogo} alt="MSB Logo" className="h-8 w-auto " />
              </Link>
            </div>

            {/* Desktop Menu — absolutely centered */}
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-8 lg:gap-10">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative py-1 text-sm tracking-wide transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeLink === link.id
                        ? "text-orange-500 font-semibold"
                        : "text-gray-500 hover:text-orange-500 font-medium"
                    }`}
                  >
                    {link.label}
                    {activeLink === link.id && (
                      <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-orange-500 rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-orange-600 hover:bg-gray-100 focus:outline-none cursor-pointer transition-colors"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle menu"
              >
                {!isMobileMenuOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Right-side Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white z-50 md:hidden shadow-2xl transform transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-end p-5 border-b border-gray-100">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg text-gray-400 hover:text-orange-600 hover:bg-orange-50 transition-all cursor-pointer"
              aria-label="Close menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto py-6 px-5">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`group flex items-center gap-4 px-4 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 text-left cursor-pointer ${
                    activeLink === link.id
                      ? "text-orange-600 bg-orange-50 border-l-4 border-orange-500"
                      : "text-gray-600 hover:text-orange-600 hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      activeLink === link.id
                        ? "bg-orange-500"
                        : "bg-gray-300 group-hover:bg-orange-400"
                    }`}
                  />
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
