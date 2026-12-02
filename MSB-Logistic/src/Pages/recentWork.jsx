import { useState } from "react";
import OurFleetImg from "../assets/Truck.webp";
import MarketingImg from "../assets/plant.png";
import ManagementImg from "../assets/Management.jpg";
import "./recentWork.css";

// Import the full detail components (already created)
import Fleet from "../Components/Fleet";
import MarketingComponent from "../Components/Marketing";
import ManagementComponent from "../Components/Management";

const cards = [
  {
    id: 1,
    img: OurFleetImg,
    category: "OUR FLEET",
    desc: "We operate a dedicated fleet of 50+ vehicles across Pakistan...",
    component: Fleet, // attach the component
  },
  {
    id: 2,
    img: MarketingImg,
    category: "MARKETING",
    desc: "Our marketing efforts combine targeted promotions...",
    component: MarketingComponent,
  },
  {
    id: 3,
    img: ManagementImg,
    category: "MANAGEMENT",
    desc: "The company is led by Malik Sher Baz and managed by his son...",
    component: ManagementComponent,
  },
];

export default function RecentWork() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="rw-section">
      <h2 className="rw-heading">Our Recent Work:</h2>

      <div className="rw-grid">
        {cards.map((card) => {
          const isExpanded = expandedId === card.id;
          const DetailComponent = card.component;

          return (
            <div
              className={`rw-card ${isExpanded ? "rw-card--expanded" : ""}`}
              key={card.id}
            >
              <div className="rw-img-wrapper">
                <img src={card.img} alt={card.category} className="rw-img" />
              </div>
              <div className="rw-body">
                <h3 className="rw-category">{card.category}</h3>
                <p className="rw-desc">{card.desc}</p>
                <button
                  className="rw-btn"
                  onClick={() => toggleExpand(card.id)}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? "Show Less" : "Read More"}
                </button>
              </div>

              {/* Inline expanded content */}
              {isExpanded && (
                <div className="rw-expanded-content">
                  <DetailComponent />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
