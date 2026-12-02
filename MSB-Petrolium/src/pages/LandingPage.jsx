import React, { useEffect } from "react";
import { useActiveSection } from "../context/ActiveSectionContext";
import { useScrollSpy } from "../hooks/useScrollSpy";
import Home from "./home";
import About from "./about";
import Services from "./services";
import Product from "./product";
import Contact from "./contact";

const sectionIds = ["Home", "About Us", "Service", "Products", "Contact"];

const LandingPage = () => {
  const { setActiveSection } = useActiveSection();

  // Scroll spy: auto-highlight nav on scroll
  useScrollSpy(sectionIds, setActiveSection);

  // Handle initial hash on page load (e.g. /#About%20Us)
  useEffect(() => {
    const rawHash = window.location.hash.replace("#", "");
    const id = decodeURIComponent(rawHash);
    if (id && sectionIds.includes(id)) {
      const el = document.getElementById(id);
      if (el) {
        setActiveSection(id);
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [setActiveSection]);

  return (
    <>
      <div id="Home">
        <Home />
      </div>
      <div id="About Us">
        <About />
      </div>
      <div id="Service">
        <Services />
      </div>
      <div id="Products">
        <Product />
      </div>
      <div id="Contact">
        <Contact />
      </div>
    </>
  );
};

export default LandingPage;
