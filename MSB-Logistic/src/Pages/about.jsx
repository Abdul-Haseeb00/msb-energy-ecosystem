import React, { useState, useEffect, useRef } from "react";
import "./about.css";
import Bouser from "../assets/Bouser.jpeg";
import Truck2 from "../assets/Truck.webp";
import Plant from "../assets/plant.png";

export default function AboutLogistics() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayTimeoutRef = useRef(null);

  const sliderImages = [
    {
      src: Bouser,
      alt: "MSB Logistics Fleet",
      title: "Modern & Well-Maintained Fleet",
    },
    { src: Plant, alt: "Logistics Hub", title: "Strategic Warehousing" },
    {
      src: Truck2,
      alt: "On-Time Delivery",
      title: "Reliable Service Across Pakistan",
    },
  ];

  const keyPoints = [
    {
      title: "Safety First",
      desc: "ADR‑compliant drivers, real‑time tracking, and rigorous safety protocols for every journey.",
    },
    {
      title: "Timely Deliveries",
      desc: "Optimised routes and 24/7 dispatch centres ensure your cargo arrives exactly when needed.",
    },
    {
      title: "Nationwide Coverage",
      desc: "Extensive hub network covering all major cities and remote areas of Pakistan.",
    },
  ];

  const stats = [
    { value: "15+", label: "Years of Excellence" },
    { value: "20+", label: "Modern Fleet Vehicles" },
    { value: "10K+", label: "Deliveries / Month" },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, sliderImages.length]);

  useEffect(() => {
    if (!isAutoPlay) {
      if (autoPlayTimeoutRef.current) clearTimeout(autoPlayTimeoutRef.current);
      autoPlayTimeoutRef.current = setTimeout(() => setIsAutoPlay(true), 10000);
    }
    return () => {
      if (autoPlayTimeoutRef.current) clearTimeout(autoPlayTimeoutRef.current);
    };
  }, [isAutoPlay]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    setIsAutoPlay(false);
  };
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length,
    );
    setIsAutoPlay(false);
  };

  return (
    <section className="about-section">
      {" "}
      <div className="about-container">
        {/* Main Grid */}
        <div className="about-grid">
          {/* Image Slider */}
          <div className="slider-wrapper">
            <div className="slider-glow" />
            <div className="slider-track">
              {sliderImages.map((image, index) => (
                <div
                  key={index}
                  className={`slide ${index === currentSlide ? "active" : ""}`}
                >
                  <img src={image.src} alt={image.alt} />
                  <div className="slide-overlay">
                    <h3 className="slide-title">{image.title}</h3>
                  </div>
                </div>
              ))}

              {/* Prev / Next */}
              <button
                className="slider-btn prev"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <svg viewBox="0 0 24 24">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                className="slider-btn next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <svg viewBox="0 0 24 24">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Dots */}
              <div className="slider-dots">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentSlide ? "active" : ""}`}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="about-content">
            <h2 className="about-title">
              About <span>MSB Logistics</span>
            </h2>
            <p className="about-description">
              MSB Logistics, a division of MSB Energy, is dedicated to providing
              safe, reliable, and efficient petroleum transportation across
              Pakistan. With years of industry experience and a strong
              commitment to excellence, we ensure that every delivery meets the
              highest standards of safety and reliability.
            </p>

            {/* Key Points */}
            <div className="key-points">
              {keyPoints.map(({ title, desc }) => (
                <div key={title} className="key-point">
                  <div className="point-dot-outer">
                    <div className="point-dot-inner" />
                  </div>
                  <div>
                    <h4 className="point-title">{title}</h4>
                    <p className="point-desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/learn-more"
              target="_self"
              rel="noopener noreferrer"
              className="cta-btn"
            >
              <span>Learn More</span>
              <svg viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          {stats.map(({ value, label }) => (
            <div key={label} className="stat-card">
              <p className="stat-value">{value}</p>
              <p className="stat-label">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
