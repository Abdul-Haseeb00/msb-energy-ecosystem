import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

const ActiveSectionContext = createContext();

export const useActiveSection = () => useContext(ActiveSectionContext);

export const ActiveSectionProvider = ({ children }) => {
  const [activeSection, setActiveSection] = useState("Home");
  const isFirstLoad = useRef(true);

  // Map section names to URL-friendly hashes
  const sectionToHash = {
    Home: "home",
    "About Us": "about-us",
    Service: "services",
    Products: "products",
    Contact: "contact",
  };

  const hashToSection = {
    home: "Home",
    "about-us": "About Us",
    services: "Service",
    products: "Products",
    contact: "Contact",
  };

  // Update URL hash when activeSection changes (user scrolls)
  useEffect(() => {
    if (isFirstLoad.current) return; // don't mess with URL on first load
    const hash = sectionToHash[activeSection];
    if (hash && window.location.hash !== `#${hash}`) {
      window.history.pushState(null, "", `#${hash}`);
    }
  }, [activeSection]);

  // Listen to hash changes (back/forward buttons, manual hash clicks)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.slice(1);
      const section = hashToSection[hash];
      if (section) {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setActiveSection(section);
        }
      }
    };

    window.addEventListener("hashchange", onHashChange);

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // On initial mount: scroll to top and reset hash
  useEffect(() => {
    // Force scroll to top
    window.scrollTo(0, 0);
    // Remove any hash from URL without triggering a scroll
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    // Mark first load as done after a short delay to avoid interference
    const timer = setTimeout(() => {
      isFirstLoad.current = false;
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer to detect visible section while scrolling
  useEffect(() => {
    const sections = ["Home", "About Us", "Service", "Products", "Contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(el);
      return observer;
    });

    return () => {
      observers.forEach((obs, i) => {
        if (obs && sections[i]) {
          const el = document.getElementById(sections[i]);
          if (el) obs.unobserve(el);
        }
      });
    };
  }, []);

  return (
    <ActiveSectionContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </ActiveSectionContext.Provider>
  );
};
