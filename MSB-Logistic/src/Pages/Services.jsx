import { useState, useEffect, useRef, useCallback } from "react";
import "./Services.css";

const services = [
  {
    id: 1,
    title: "Real-time Tracking & Monitoring",
    description:
      "Our tracking systems give you continuous visibility. From dispatch to delivery, clients receive real-time updates with full transparency and peace of mind.",
  },
  {
    id: 2,
    title: "Safety & Compliance",
    description:
      "Safety is central to our operations. We follow petroleum transport regulations, conduct safety drills, and enforce strict standards for protection.",
  },
  {
    id: 3,
    title: "Fuel Tanker Transport",
    description:
      "We provide safe and timely petroleum transportation across Pakistan. Our modern fleet ensures secure deliveries from depots to distribution points.",
  },
  {
    id: 4,
    title: "Fleet Management & Maintenance",
    description:
      "Our strength comes from a well-maintained fleet with regular inspections. Dedicated teams keep vehicles ready, reducing downtime and maximizing efficiency.",
  },
  {
    id: 5,
    title: "Route Optimization & Scheduling",
    description:
      "Using advanced planning tools, we create optimized routes that cut travel time, save fuel, and ensure timely deliveries with efficiency.",
  },
];

// Card widths + gap — must match CSS
const INACTIVE_W = 220;
const ACTIVE_W = 300;
const GAP = 10;
const STEP = INACTIVE_W + GAP;
const WINDOW = 4; // how many extra cards to render on each side (buffers)

export default function ServicesSection() {
  const total = services.length;
  // Start deep in the "middle" so we never run into negative keys early on
  const [cursor, setCursor] = useState(total * 100);
  const animatingRef = useRef(false);

  const active = ((cursor % total) + total) % total;

  const go = useCallback((dir) => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    setCursor((prev) => prev + dir);
    setTimeout(() => {
      animatingRef.current = false;
    }, 500); // match CSS transition
  }, []);

  // Auto-play every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!animatingRef.current) {
        go(1);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [go]);

  const ACTIVE_HALF = ACTIVE_W / 2;
  const INACTIVE_HALF = INACTIVE_W / 2;
  const FIRST_STEP = ACTIVE_HALF + GAP + INACTIVE_HALF;

  const getCardX = (relPos) => {
    if (relPos === 0) return 0;
    const sign = relPos > 0 ? 1 : -1;
    const abs = Math.abs(relPos);
    return sign * (FIRST_STEP + (abs - 1) * STEP);
  };

  // Build the sliding window of cards around the current cursor
  const cards = [];
  for (let offset = -WINDOW; offset <= WINDOW; offset++) {
    const i = cursor + offset; // absolute, unique key
    const svcIndex = ((i % total) + total) % total;
    const relPos = offset;
    const isActive = relPos === 0;
    const absRel = Math.abs(relPos);
    const isEdge = absRel === 2;

    const cardClass = [
      "card",
      isActive ? "card-active" : "card-inactive",
      isEdge ? "card-edge" : "",
    ]
      .filter(Boolean)
      .join(" ");

    cards.push(
      <div
        key={i}
        className={cardClass}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translateX(calc(${getCardX(relPos)}px - 50%)) translateY(-50%)`,
          transition:
            "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease",
          opacity: absRel > 2 ? 0 : undefined,
          pointerEvents: absRel > 2 ? "none" : "auto",
        }}
        onClick={() => {
          if (!isActive && !animatingRef.current && absRel <= 2) {
            go(relPos > 0 ? 1 : -1);
          }
        }}
      >
        <h3 className="card-title">{services[svcIndex].title}</h3>
        <p className="card-desc">{services[svcIndex].description}</p>
      </div>,
    );
  }

  return (
    <section className="services-section">
      <h2 className="services-title">Services</h2>

      <div className="carousel-wrapper">
        <button className="nav-btn nav-btn-left" onClick={() => go(-1)}>
          &#8592;
        </button>
        <button className="nav-btn nav-btn-right" onClick={() => go(1)}>
          &#8594;
        </button>

        <div className="cards-stage">{cards}</div>
      </div>

      <div className="dots">
        {services.map((_, i) => {
          const diff = i - active;
          let dir = diff > 0 ? 1 : -1;
          if (diff > total / 2) dir = -1;
          if (diff < -total / 2) dir = 1;

          return (
            <button
              key={i}
              className={`dot ${i === active ? "dot-active" : ""}`}
              onClick={() => {
                if (!animatingRef.current && i !== active) {
                  go(dir);
                }
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
