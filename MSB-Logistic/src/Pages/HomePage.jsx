import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Home from "./Home";
import About from "./about";
import Services from "./Services";
import RecentWork from "./recentWork";
import TrustedCustomers from "./trustedcustomer";
import WhyChoose from "./whyChoose";
import ContactUs from "./contactus";

const pathToId = {
  "/": "home",
  "/about-us": "about-us",
  "/service": "service",
  "/works": "works",
  "/contact": "contact",
};

const SECTIONS = Object.entries(pathToId).map(([path, id]) => ({ path, id }));

const seoData = {
  home: {
    title: "MSB Logistics – Reliable Petroleum Transportation",
    description:
      "Welcome to MSB Logistics. Safe, reliable, and efficient petroleum transportation across Pakistan.",
  },
  "about-us": {
    title: "About Us – MSB Logistics",
    description:
      "Learn about MSB Logistics, a division of MSB Energy, dedicated to safe fuel transportation with a modern fleet.",
  },
  service: {
    title: "Our Services – MSB Logistics",
    description:
      "Real-time tracking, fleet management, safety compliance, and fuel transport services across Pakistan.",
  },
  works: {
    title: "Our Recent Work – MSB Logistics",
    description:
      "See how MSB Logistics operates its fleet, manages marketing, and maintains nationwide coverage.",
  },
  contact: {
    title: "Contact Us – MSB Logistics",
    description:
      "Get in touch with MSB Logistics for your petroleum transportation needs. Call, email, or visit us.",
  },
};

export default function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const isManualScrolling = useRef(false);
  const scrollLockTimer = useRef(null);
  const rafId = useRef(null);
  const spyTimeout = useRef(null);
  const isInitialized = useRef(false);
  const initTimer = useRef(null);
  const currentPathRef = useRef(location.pathname);
  const lastActiveId = useRef(null);

  useEffect(() => {
    currentPathRef.current = location.pathname;
  }, [location.pathname]);

  // ── 1. Scroll to section when URL changes ──
  useEffect(() => {
    const shouldScroll = location.state?.scroll !== false;
    if (!shouldScroll) return;

    const path = location.pathname;
    const timer = setTimeout(() => {
      if (path === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const sectionId = pathToId[path] || "home";
        const el = document.getElementById(sectionId);
        if (el) {
          isManualScrolling.current = true;
          clearTimeout(scrollLockTimer.current);
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          scrollLockTimer.current = setTimeout(() => {
            isManualScrolling.current = false;
          }, 700);
        }
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [location.key, location.state]);

  // ── 2. Block scroll spy briefly after route change ──
  useEffect(() => {
    clearTimeout(initTimer.current);
    isInitialized.current = false;
    initTimer.current = setTimeout(() => {
      isInitialized.current = true;
    }, 800);

    return () => clearTimeout(initTimer.current);
  }, [location.key]);

  // ── 3. Scroll spy: instant visual broadcast + debounced URL update ──
  useEffect(() => {
    const OFFSET = 90; // navbar height + buffer

    const getElementTop = (id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return rect.top + window.scrollY;
    };

    const getActivePath = () => {
      const scrollPos = window.scrollY + OFFSET;

      for (let i = 0; i < SECTIONS.length; i++) {
        const { path, id } = SECTIONS[i];
        const top = getElementTop(id);
        if (top === null) continue;

        const nextId = SECTIONS[i + 1]?.id;
        const nextTop = nextId ? getElementTop(nextId) : null;
        const bottom =
          nextTop !== null ? nextTop : document.documentElement.scrollHeight;

        if (scrollPos >= top && scrollPos < bottom) {
          return path;
        }
      }
      return "/";
    };

    const onScroll = () => {
      if (isManualScrolling.current || !isInitialized.current) return;

      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const activePath = getActivePath();
        if (activePath !== currentPathRef.current) {
          const activeId = pathToId[activePath] || "home";

          // 🔥 INSTANT: broadcast to Navbar so highlight updates immediately
          if (activeId !== lastActiveId.current) {
            lastActiveId.current = activeId;
            window.dispatchEvent(
              new CustomEvent("nav:active-section", { detail: activeId }),
            );
          }

          // 🐢 BACKGROUND: debounce URL update so history stays clean
          clearTimeout(spyTimeout.current);
          spyTimeout.current = setTimeout(() => {
            if (isManualScrolling.current) return;
            navigate(activePath, { replace: true, state: { scroll: false } });
          }, 400);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const firstCheck = setTimeout(onScroll, 800);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId.current);
      clearTimeout(spyTimeout.current);
      clearTimeout(scrollLockTimer.current);
      clearTimeout(firstCheck);
    };
  }, [navigate]);

  const activeSection = pathToId[location.pathname] || "home";
  const meta = seoData[activeSection] || seoData.home;

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>

      <div id="home">
        <Home />
      </div>
      <div id="about-us">
        <About />
      </div>
      <div id="service">
        <Services />
      </div>
      <div id="trusted-customers">
        <TrustedCustomers />
      </div>
      <div id="why-choose">
        <WhyChoose />
      </div>
      <div id="works">
        <RecentWork />
      </div>
      <div id="contact">
        <ContactUs />
      </div>
    </>
  );
}
