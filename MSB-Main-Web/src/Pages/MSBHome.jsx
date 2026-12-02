import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../App.css";
import Rectangle5 from "../assets/Rectangle 5.png";
import Pipeline from "../assets/Pipeline.jpg";
import Ship from "../assets/Ship.png";
import Worker from "../assets/Workers.png";
import Plant from "../assets/Plant.png";
import Pipes from "../assets/Pipes.png";
import Tank from "../assets/tank.png";
import Petrol from "../assets/Petrol.png";
import Trade from "../assets/Trade.png";
import HomeIcon from "../assets/Home.png";
import Future from "../assets/Future.png";
import Filling from "../assets/Filling.jpg";
import Cylinder from "../assets/Cylinder.jpg";
import Machine from "../assets/LPG MACHINE.webp";
import Zone from "../assets/ZONE.jpg";
import plantAsset from "../assets/Plant.png";
import Truck from "../assets/Truck.webp";
import Bouser from "../assets/Bouser-IMG.jpeg";
import Logistics from "../assets/G.png";
import Econ from "../assets/E.jpg";

// ---------- Constants for counter ----------
const COUNTER_FINAL_NUMBERS = [20, 10, 0, 9];
const COUNTER_LABELS = [
  "LPG Bowsers",
  "Terminals",
  "Petrol Pumps",
  "LPG Depots",
];

// ---------- Hero Section ----------
const HeroSection = () => (
  <div className="msb-home-container">
    <div className="curve-section">
      <picture>
        <source media="(max-width: 1024px)" srcSet={Bouser} />
        <img
          src={Rectangle5}
          alt="Curve Design"
          className="curve-bg"
          loading="lazy"
        />
      </picture>
      <div id="home" className="curve-content">
        <h1>
          Welcome to{" "}
          <span className="company-name">
            <span style={{ color: "#283170" }}>M</span>
            <span style={{ color: "#f47e20" }}>S</span>
            <span style={{ color: "#283170" }}>B</span>{" "}
            <span style={{ color: "#283170" }}>GROUP</span>
          </span>
        </h1>
        <p className="subtitle">
          The Pakistan Private Limited (PVT.LTD) Company
        </p>
        <p>
          MSB-Energy Group is committed to providing high-quality petroleum
          supply, logistics, and energy solutions across Pakistan
        </p>
        <button
          className="contact-btn"
          onClick={() => {
            const contactEl = document.getElementById("contact");
            if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Contact US
        </button>
      </div>
    </div>
  </div>
);

// ---------- About Section ----------

const AboutSection = () => {
  const companies = [
    {
      number: "01",
      name: "MSB ENERGY",
      subtitle: "Pakistan PVT. LTD",
      colorClass: "orange",
      image: Bouser,
      link: "/learn-more",
    },
    {
      number: "02",
      name: "MSB LOGISTIC",
      subtitle: "Pakistan PVT. LTD",
      colorClass: "blue",
      image: Truck,
      link: "http://localhost:5177/",
    },
    {
      number: "03",
      name: "MSB PETROLEUM",
      subtitle: "Pakistan PVT. LTD",
      colorClass: "gray",
      image: Logistics,
      link: "http://localhost:5175/#home",
    },
    {
      number: "04",
      name: "ECON LPG",
      subtitle: "Pakistan PVT. LTD",
      colorClass: "green",
      image: Econ,
      link: "http://localhost:5173/", // ← update this when the link is available
    },
  ];

  const features = [
    "Licensed & Approved by OGRA",
    "Reliable Energy Supply & Distribution",
    "Safe & Sustainable Practices",
    "Customer-Centered Services",
  ];

  return (
    <div className="msb-about-container">
      <div className="header-section">
        <div className="ribbon-container">
          <svg
            width="520"
            height="100"
            viewBox="0 0 520 100"
            className="ribbon-svg"
            aria-hidden="true"
          >
            <path
              d="M 20 50 Q 10 30, 30 20 L 200 10 Q 220 8, 240 15 L 350 25 Q 370 30, 380 35 L 470 45 Q 490 50, 490 55 L 500 60 Q 510 70, 490 80 L 380 75 Q 360 73, 340 70 L 230 65 Q 210 63, 200 68 L 50 75 Q 30 78, 20 50 Z"
              fill="#FF8C42"
            />
          </svg>
          <div className="ribbon-text">
            <h2>ITS ALL ABOUT MSB GROUP</h2>
          </div>
        </div>
      </div>

      <div className="companies-section">
        <div className="companies-grid">
          {companies.map((company, idx) => (
            <div key={idx} className={`company-card ${company.colorClass}`}>
              <div className="card-content">
                {/* Front */}
                <div className="card-front">
                  <h3 className={`company-number ${company.colorClass}`}>
                    {company.number}
                  </h3>
                  <h4 className="company-name">{company.name}</h4>
                  <p className="company-subtitle">{company.subtitle}</p>
                  <a
                    href={company.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="more-details-btn"
                  >
                    MORE DETAILS
                  </a>
                </div>

                {/* Expanded */}
                <div className="card-expanded">
                  <div className="expanded-image">
                    <a
                      href={company.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={company.image}
                        alt={company.name}
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="expanded-content">
                    <h4 className="expanded-name">{company.name}</h4>
                    <p className="expanded-subtitle">{company.subtitle}</p>
                    <a
                      href={company.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="more-details-btn-expanded"
                    >
                      MORE DETAILS
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section">
        <div className="about-grid">
          <div className="images-section">
            <div className="images-grid">
              <div className="image-large">
                <img src={Pipeline} alt="Industrial" loading="lazy" />
              </div>
              <div className="image-small">
                <img src={Plant} alt="Worker" loading="lazy" />
              </div>
              <div className="image-small">
                <img src={Worker} alt="Cylinders" loading="lazy" />
              </div>
            </div>
            <div className="experience-badge">
              <span className="experience-number">04</span>
              <div className="experience-plus">+</div>
              <div className="experience-text">
                Year Of
                <br />
                Experience
              </div>
            </div>
          </div>

          <div className="content-section">
            <div className="about-label">
              <div className="label-icon">
                <div className="label-dot"></div>
              </div>
              <span className="label-text">ABOUT US</span>
            </div>
            <h2 className="about-heading">
              Building trust through
              <br />
              <span>Energy Innovation</span>
            </h2>
            <p className="about-description">
              MSB Energy Pakistan Private Limited is a licensed energy company
              approved by OGRA and the Explosives Department. Since 2021, we
              have been delivering reliable services and bringing innovation to
              the energy sector. Our mission is to provide customers with safe,
              dependable, and high-quality energy solutions.
            </p>
            <div className="features-list">
              {features.map((feat, i) => (
                <div key={i} className="feature-item">
                  <div className="feature-icon">
                    <svg
                      className="checkmark"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="feature-text">{feat}</span>
                </div>
              ))}
            </div>
            {/* <Link to="/learn-more" className="learn-more-btn-link">
              <button className="learn-more-btn">
                Learn More{" "}
                <svg
                  className="arrow-icon"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Energy Powers Section ----------
const EnergyPowersSection = () => {
  const services = [
    {
      icon: Petrol,
      title: "Fuel Supply & Distribution",
      description:
        "Reliable delivery of petroleum and gas products across Pakistan.",
    },
    {
      icon: Tank,
      title: "Storage & Transportation",
      description:
        "Safe and efficient logistics with certified infrastructure.",
    },
    {
      icon: HomeIcon,
      title: "Marketing & Sales",
      description: "Customer-focused solutions ensuring quality and trust.",
    },
    {
      icon: Trade,
      title: "Energy Trading",
      description: "Professional trading in oil, gas, and related products.",
    },
    {
      icon: Future,
      title: "Future Expansion",
      description:
        "Innovating and investing in renewable and sustainable energy.",
    },
  ];

  const handleGetQuoteClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="energy-powers-container">
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Energy That Powers The Future
            <br />
          </h1>
        </div>
      </div>
      <div className="content-wrapper">
        <div className="content-grid">
          <div className="safety-card">
            <h2 className="card-title">Safety & Reliability First</h2>
            <div className="card-image-container">
              <img
                src={Ship}
                alt="Oil Rig"
                className="card-image"
                loading="lazy"
              />
            </div>
            <p className="card-description">
              At MSB Energy, safety and trust are our top priorities. We follow
              the best industry practices to ensure secure and timely services
              for our customers.
            </p>
            <button className="quote-button" onClick={handleGetQuoteClick}>
              Get a Quote <span className="arrow-icon">→</span>
            </button>
          </div>
          <div className="services-list">
            {services.map((s, i) => (
              <div key={i} className="service-item">
                <div className="service-icon-wrapper">
                  <img
                    src={s.icon}
                    alt={s.title}
                    className="service-icon"
                    loading="lazy"
                  />
                </div>
                <div className="service-content">
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-description">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Services Section ----------
const ServicesSection = () => {
  const servicesList = [
    {
      title: "LPG Services",
      description:
        "About Econ LPG: sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
    },
    {
      title: "Logistic Services",
      description:
        "Malik Sher Baz & Company (MSB Logistics) is a transportation company that aims to be one of the largest logistics companies in the Pakistan.",
    },
    {
      title: "Petroleum Services",
      description:
        "MSB Petroleum is the project of MSB Group to facilitate our own Fleets and fulfill our requirements, we can give best services to our customers.",
    },
  ];
  return (
    <div
      className="services-section"
      style={{ backgroundImage: `url(${Pipeline})` }}
    >
      <div className="services-overlay"></div>
      <div className="services-content">
        <div className="services-header">
          <div className="service-label">
            <span className="label-icon">⚙</span>
            <span className="label-text">SERVICE</span>
          </div>
          <h2 className="services-title">
            Creating New Traditions While Keeping The Old Ones
          </h2>
        </div>
        <div className="services-grid">
          {servicesList.map((s, i) => (
            <div key={i} className="service-card">
              <h3 className="service-card-title">{s.title}</h3>
              <p className="service-card-description">{s.description}</p>
              <button className="service-details-btn">MORE DETAILS</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------- Counter Section ----------
const CounterSection = () => {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const hasAnimatedRef = useRef(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let step = 0;

    intervalRef.current = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts(
        COUNTER_FINAL_NUMBERS.map((final) => Math.floor(progress * final)),
      );
      if (step >= steps) {
        setCounts(COUNTER_FINAL_NUMBERS);
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, stepTime);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mb-12">
          <p className="text-xs tracking-widest text-gray-400 uppercase mb-2">
            What We Have
          </p>
          <h1 className="text-2xl font-light text-gray-700 tracking-wide">
            WE ARE A LEADING ENERGY FIRM
          </h1>
          <br />
          <br />
        </div>
        <div className="grid grid-cols-4 gap-16 max-w-4xl mx-auto px-8">
          {COUNTER_FINAL_NUMBERS.map((_, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="counter-number text-6xl font-semibold text-gray-800 mb-3">
                {counts[idx]}
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                {COUNTER_LABELS[idx]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------- Products Section ----------
const ProductsSection = () => {
  const products = [
    { id: 1, title: "LPG FILLING STATION", image: Filling },
    { id: 2, title: "LPG CYLINDERS", image: Cylinder },
    { id: 3, title: "LPG ZONE", image: Zone },
    { id: 4, title: "LPG LINE ZONE", image: Pipes },
    { id: 5, title: "LPG MACHINES", image: Machine },
    { id: 6, title: "LPG PUMP", image: plantAsset },
  ];
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <p className="text-[21px] tracking-[0.130rem] text-orange-500 uppercase font-semibold">
              PRODUCT'S
            </p>
          </div>
          <br />
          <br />
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-gray-300 text-2xl font-bold">OUR</span>
          </div>
          <h2 className="text-[22px] font-normal text-gray-800 tracking-[0.02em]">
            LATEST PRODUCTS
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center w-full">
          {products.map((p) => (
            <div key={p.id} className="product-card group w-full max-w-sm">
              <div className="product-image-wrapper">
                <img
                  src={p.image}
                  alt={p.title}
                  className="product-image"
                  loading="lazy"
                />
              </div>
              <div className="product-title-wrapper">
                <h3 className="product-title">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------- Contact Section ----------
const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    website: "",
    message: "",
  });
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };
  return (
    <div id="contact" className="contact-section">
      <div className="contact-container">
        <div className="header-banner">
          <h2 className="banner-text">Get in touch with us</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-description">
              Reach out for any inquiries, support, or to discuss how we can
              meet your further needs.
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div className="contact-details">
                  <h3 className="contact-title">Contact</h3>
                  <p className="contact-value">+92 300 1234567</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div className="contact-details">
                  <h3 className="contact-title">E-mail</h3>
                  <p className="contact-value">info@domainname.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div className="contact-details">
                  <h3 className="contact-title">Our Address</h3>
                  <p className="contact-value">
                    78-Al-Razzaq Plaza, First Floor, Near Dominos Pizza,
                    <br />
                    Commercial Area, Rawalpindi, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <h2 className="form-heading">
              Contact <span className="form-heading-highlight">Us</span>
            </h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Enter your e-mail"
                value={formData.email}
                onChange={handleChange}
                className="form-input full-width"
                required
              />
              <input
                type="text"
                name="website"
                placeholder="Enter your website"
                value={formData.website}
                onChange={handleChange}
                className="form-input full-width"
              />
              <textarea
                name="message"
                placeholder="Write Message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                rows="5"
                required
              ></textarea>
              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- MSBHome Component (all sections rendered immediately) ----------
// ---------- MSBHome Component (all sections rendered immediately) ----------
const MSBHome = () => {
  const location = useLocation();
  const [pageMetadata, setPageMetadata] = useState({
    title: "MSB Energy – Home | Petroleum & Energy Solutions",
    description:
      "MSB Energy provides high-quality petroleum supply, logistics, and energy solutions across Pakistan.",
  });
  const [activeLink, setActiveLink] = useState("home");
  const isProgrammaticScroll = useRef(false);
  const pendingScrollTarget = useRef(null);

  const scrollToElement = (elementId, behavior = "smooth") => {
    const element = document.getElementById(elementId);
    if (element) {
      const offset = 70;
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior });
    }
  };

  // 1. Handle navigation via state (from Footer, LearnMore, Navbar)
  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      // Clear the state to prevent re-triggering on refresh
      window.history.replaceState({}, document.title);

      // Disable hash sync and scroll spy during programmatic scroll
      isProgrammaticScroll.current = true;
      pendingScrollTarget.current = sectionId;

      const tryScroll = (attempts = 0) => {
        const element = document.getElementById(sectionId);
        if (element) {
          // First, set active link to target section
          setActiveLink(sectionId);
          // Then scroll
          const offset = 70;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
          // Re-enable hash sync after scroll finishes
          setTimeout(() => {
            isProgrammaticScroll.current = false;
            pendingScrollTarget.current = null;
            // Update URL hash to match the section (optional)
            if (sectionId !== "home") {
              window.history.replaceState(null, "", `#${sectionId}`);
            } else {
              window.history.replaceState(null, "", "/");
            }
          }, 800);
        } else if (attempts < 10) {
          setTimeout(() => tryScroll(attempts + 1), 100);
        } else {
          isProgrammaticScroll.current = false;
          pendingScrollTarget.current = null;
        }
      };
      tryScroll();
    }
  }, [location.state]);

  // 2. Handle query parameter ?scrollTo=contact (backup)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const scrollTo = params.get("scrollTo");
    if (scrollTo) {
      window.history.replaceState({}, "", "/");
      isProgrammaticScroll.current = true;
      pendingScrollTarget.current = scrollTo;
      const tryScroll = (attempts = 0) => {
        const element = document.getElementById(scrollTo);
        if (element) {
          setActiveLink(scrollTo);
          const offset = 70;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
          setTimeout(() => {
            isProgrammaticScroll.current = false;
            pendingScrollTarget.current = null;
            if (scrollTo !== "home") {
              window.history.replaceState(null, "", `#${scrollTo}`);
            }
          }, 800);
        } else if (attempts < 10) {
          setTimeout(() => tryScroll(attempts + 1), 100);
        } else {
          isProgrammaticScroll.current = false;
          pendingScrollTarget.current = null;
        }
      };
      tryScroll();
    }
  }, [location.search]);

  // Scroll spy – only updates activeLink, but is disabled during programmatic scroll
  useEffect(() => {
    if (location.pathname !== "/") return;
    const sections = ["home", "about", "service", "product", "contact"];
    const offset = 80;
    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;
      let currentSection = "";
      const scrollPosition = window.scrollY + offset;
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < bottom) {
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
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname, activeLink]);

  // Sync URL hash with activeLink – but skip during programmatic scroll
  useEffect(() => {
    if (location.pathname !== "/") return;
    if (isProgrammaticScroll.current) return;
    const currentHash = window.location.hash.slice(1);
    if (activeLink && currentHash !== activeLink) {
      // Only update hash if it's not "home" (home should have no hash)
      if (activeLink === "home") {
        if (window.location.hash !== "") {
          window.history.replaceState(null, "", "/");
        }
      } else {
        window.history.replaceState(null, "", `#${activeLink}`);
      }
    }
  }, [activeLink, location.pathname]);

  // Handle manual hash changes (user clicking on a hash link or back/forward)
  useEffect(() => {
    if (location.pathname !== "/") return;
    const handleHashChange = () => {
      if (isProgrammaticScroll.current) return;
      const hash = window.location.hash.slice(1);
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          setActiveLink(hash);
          const offset = 70;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
        }
      } else {
        // No hash – assume home
        setActiveLink("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    // Also handle initial hash on load
    const initialHash = window.location.hash.slice(1);
    if (initialHash) {
      setTimeout(() => {
        if (!isProgrammaticScroll.current) {
          const element = document.getElementById(initialHash);
          if (element) {
            setActiveLink(initialHash);
            const offset = 70;
            const elementPosition =
              element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
              top: elementPosition - offset,
              behavior: "auto",
            });
          }
        }
      }, 100);
    }
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [location.pathname]);

  // Scroll‑spy metadata update (unchanged, but keep it)
  useEffect(() => {
    const sections = ["home", "about", "service", "product", "contact"];
    const offset = 100;
    const updateMetadata = () => {
      const scrollPos = window.scrollY + offset;
      let currentSection = "home";
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            currentSection = sectionId;
            break;
          }
        }
      }
      switch (currentSection) {
        case "home":
          setPageMetadata({
            title: "MSB Energy – Home | Petroleum & Energy Solutions",
            description:
              "MSB Energy is Pakistan's trusted provider of high-quality petroleum supply, logistics, and energy solutions.",
          });
          break;
        case "about":
          setPageMetadata({
            title: "About MSB Group | Energy Innovation & Trust",
            description:
              "Learn about MSB Group – licensed by OGRA, committed to safety, reliability and energy innovation in Pakistan.",
          });
          break;
        case "service":
          setPageMetadata({
            title: "Our Services | LPG, Logistics & Petroleum",
            description:
              "MSB Energy offers LPG services, logistic solutions, petroleum supply, and energy trading across Pakistan.",
          });
          break;
        case "product":
          setPageMetadata({
            title: "Our Products | LPG Equipment & Machinery",
            description:
              "Explore our range of LPG filling stations, cylinders, pumps, and industrial equipment.",
          });
          break;
        case "contact":
          setPageMetadata({
            title: "Contact MSB Energy | Get in Touch",
            description:
              "Reach out to MSB Energy for inquiries, support, or partnerships – we're here to help.",
          });
          break;
        default:
          break;
      }
    };
    window.addEventListener("scroll", updateMetadata);
    updateMetadata();
    return () => window.removeEventListener("scroll", updateMetadata);
  }, []);

  return (
    <>
      <Helmet>
        <title>{pageMetadata.title}</title>
        <meta name="description" content={pageMetadata.description} />
        <link rel="canonical" href="https://www.msbenergy.com/" />
      </Helmet>
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <div id="energy">
        <EnergyPowersSection />
      </div>
      <div id="service">
        <ServicesSection />
      </div>
      <div id="counter">
        <CounterSection />
      </div>
      <div id="product">
        <ProductsSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
};

export default MSBHome;
