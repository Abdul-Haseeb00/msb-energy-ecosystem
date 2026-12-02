# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Css for services

- {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  }

.services-section {
min-height: 60vh;
background: linear-gradient(135deg, #006a4e 0%, #0a2239 100%);
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
padding: 60px 24px 80px;
font-family: "DM Sans", sans-serif;
position: relative;
overflow: hidden;
}

.services-section::before {
content: "";
position: absolute;
width: 600px;
height: 600px;
border-radius: 50%;
background: radial-gradient(
circle,
rgba(255, 255, 255, 0.04) 0%,
transparent 70%
);
top: -200px;
left: -200px;
pointer-events: none;
}

.services-section::after {
content: "";
position: absolute;
width: 500px;
height: 500px;
border-radius: 50%;
background: radial-gradient(
circle,
rgba(0, 106, 78, 0.15) 0%,
transparent 70%
);
bottom: -150px;
right: -100px;
pointer-events: none;
}

/_ ── Title ── _/
.services-title {
font-family:
-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
sans-serif;
font-size: clamp(2rem, 5vw, 3.2rem);
font-weight: 700;
color: #ffffff;
text-transform: uppercase;
margin-bottom: 36px;
position: relative;
z-index: 2;
}

── Carousel Wrapper ── .carousel-wrapper {
position: relative;
width: 100%;
max-width: 1200px;
z-index: 2;
overflow: hidden;
}

.cards-track {
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
padding: 10px;
}

/_ ── Cards ── _/
.card {
flex-shrink: 0;
border-radius: 20px;
padding: 36px 32px;
cursor: pointer;
transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
position: relative;
overflow: hidden;
user-select: none;
}

.card::before {
content: "";
position: absolute;
inset: 0;
border-radius: 20px;
background: linear-gradient(
135deg,
rgba(255, 255, 255, 0.06) 0%,
transparent 60%
);
pointer-events: none;
}

.card-inactive {
width: 220px;
min-height: 280px;
background: rgba(10, 62, 130, 0.75);
backdrop-filter: blur(8px);
border: 1px solid rgba(255, 255, 255, 0.08);
transform: scale(0.88);
opacity: 0.75;
}

.card-edge {
transform: scale(0.78);
opacity: 0.45;
}

.card-active {
width: 300px;
min-height: 400px;
background: #ffffff;
transform: scale(1);
opacity: 1;
box-shadow:
0 30px 80px rgba(0, 0, 0, 0.35),
0 0 0 1px rgba(255, 255, 255, 0.1);
z-index: 10;
}

.card-title {
font-family:
-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
sans-serif;
font-weight: 700;
margin-bottom: 18px;
line-height: 1.25;
}

.card-inactive .card-title {
font-size: 1.1rem;
color: #ffffff;
}

.card-active .card-title {
font-size: 1.55rem;
color: #0a2239;
}

.card-desc {
line-height: 1.7;
}

.card-inactive .card-desc {
font-size: 0.82rem;
color: rgba(255, 255, 255, 0.65);
font-weight: 300;
}

.card-active .card-desc {
font-size: 1.05rem;
color: #2d6a8f;
font-weight: 400;
}

/_ ── Navigation Buttons ── _/
.nav-btn {
position: absolute;
top: 50%;
transform: translateY(-50%);
z-index: 20;
width: 44px;
height: 44px;
border-radius: 50%;
border: 1.5px solid rgba(255, 255, 255, 0.25);
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(8px);
color: #fff;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.3s ease;
font-size: 1.1rem;
}

.nav-btn:hover {
background: rgba(255, 255, 255, 0.2);
border-color: rgba(255, 255, 255, 0.5);
}

.nav-btn-left {
left: 0;
}

.nav-btn-right {
right: 0;
}

/_ ── Dots ── _/
.dots {
display: flex;
gap: 10px;
margin-top: 36px;
z-index: 2;
position: relative;
}

.dot {
width: 10px;
height: 10px;
border-radius: 50%;
border: none;
cursor: pointer;
transition: all 0.35s ease;
background: rgba(255, 255, 255, 0.35);
padding: 0;
}

.dot-active {
background: #ffffff;
width: 18px;
border-radius: 5px;
}

import { useState } from "react";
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

function getVisibleIndices(active, total) {
return [
(active - 2 + total) % total,
(active - 1 + total) % total,
active,
(active + 1) % total,
(active + 2) % total,
];
}

export default function ServicesSection() {
const [active, setActive] = useState(2);
const total = services.length;
const visible = getVisibleIndices(active, total);

const go = (dir) => {
setActive((prev) => (prev + dir + total) % total);
};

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

        <div className="cards-track">
          {visible.map((svcIdx, position) => {
            const svc = services[svcIdx];
            const isActive = position === 2;
            const isEdge = position === 0 || position === 4;

            const cardClass = [
              "card",
              isActive ? "card-active" : "card-inactive",
              isEdge ? "card-edge" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div
                key={svcIdx}
                className={cardClass}
                onClick={() => {
                  if (!isActive) go(position - 2);
                }}
              >
                {/* <span className="card-number">0{svcIdx + 1}</span> */}
                <span className="card-accent" />
                <h3 className="card-title">{svc.title}</h3>
                <p className="card-desc">{svc.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="dots">
        {services.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === active ? "dot-active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>

);
}
