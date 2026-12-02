import React, {
  createContext,
  useState,
  useContext,
  useRef,
  useEffect,
} from "react";

const ActiveSectionContext = createContext();

export const useActiveSection = () => useContext(ActiveSectionContext);

// Mapping section IDs ↔ URL hashes
const sectionToHash = {
  Home: "", // no hash for Home
  "About Us": "about-us",
  Service: "service",
  Works: "works",
  Contact: "contact",
};

// Reverse mapping for initial load
const hashToSection = Object.fromEntries(
  Object.entries(sectionToHash).map(([key, value]) => [value, key]),
);

export const ActiveSectionProvider = ({ children }) => {
  const [activeSection, setActiveSection] = useState("Home");
  const navbarRef = useRef(null);

  const getNavbarHeight = () => navbarRef.current?.offsetHeight || 80;

  const scrollToSection = (sectionId) => {
    // Update the URL hash first
    const hash = sectionToHash[sectionId] || "";
    window.location.hash = hash;

    // Special case: Home → scroll to top
    if (sectionId === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("Home");
      return;
    }

    // Scroll to the actual element
    const element = document.getElementById(sectionId);
    if (!element) return;
    const navbarHeight = getNavbarHeight();
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - navbarHeight;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    setActiveSection(sectionId);
  };

  // Initial load: if there's a hash, scroll to the matching section
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hashToSection[hash]) {
      const sectionId = hashToSection[hash];
      // Small timeout to let the DOM fully render
      setTimeout(() => scrollToSection(sectionId), 100);
    }
  }, []);

  // Scroll spy
  useEffect(() => {
    const sectionIds = ["Home", "About Us", "Service", "Works", "Contact"];
    const navbarHeight = getNavbarHeight();
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActiveSection(id),
        { threshold: 0.2, rootMargin: `-${navbarHeight}px 0px 0px 0px` },
      );
      observer.observe(el);
      return observer;
    });
    return () =>
      observers.forEach((obs, i) => {
        const el = document.getElementById(sectionIds[i]);
        if (obs && el) obs.unobserve(el);
      });
  }, []);

  return (
    <ActiveSectionContext.Provider
      value={{ activeSection, setActiveSection, scrollToSection, navbarRef }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
};
