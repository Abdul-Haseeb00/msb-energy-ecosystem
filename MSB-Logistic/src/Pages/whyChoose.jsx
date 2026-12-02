import Truck from "../assets/truck.jpg";
import Drive from "../assets/drive.jpg";
import Emergency from "../assets/emergency.jpg";
import Safety from "../assets/safety.jpg";
import Tracking from "../assets/tracking.jpg";

import "./WhyChoose.css";

const items = [
  {
    img: Truck,
    title: "Nationwide Reach",
    desc: "MSB Logistics Provides Delivery Coverage Across Pakistan With Regional Depots And Hubs, Serving Both Urban And Remote Areas Consistently.",
  },
  {
    img: Drive,
    title: "Experience Fleet & Drivers",
    desc: "Our Fleet Is Managed By Trained Drivers And Logistics Experts Who Ensure Safe, Efficient, And Timely Petroleum Transportation.",
  },
  {
    img: Emergency,
    title: "Safety First",
    desc: "We Strictly Follow Petroleum Transport Regulations And Industry Standards, Guaranteeing Protection For People, Assets, And The Environment.",
  },
  {
    img: Tracking,
    title: "24/7 Tracking & Transparency",
    desc: "Clients Receive Real-Time Shipment Updates With Full Transparency And Accountability Through Our Advanced Tracking Systems.",
  },
  {
    img: Safety,
    title: "Emergency Response",
    desc: "A Dedicated Response Team Ensures Quick Mobilization And Reliable Support During Unexpected Logistics Challenges.",
  },
];

export default function WhyChoose() {
  return (
    <section className="why-section">
      <h2 className="why-title">Why Choose MSB Logistics</h2>

      <div className="why-content">
        {/* SVG connector line — dips under each circle */}
        <svg
          className="connector-svg"
          viewBox="0 0 1000 130"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M 0,65 L 45,65 A 55,55 0 0 0 155,65 L 245,65 A 55,55 0 0 0 355,65 L 445,65 A 55,55 0 0 0 555,65 L 645,65 A 55,55 0 0 0 755,65 L 845,65 A 55,55 0 0 0 955,65 L 1000,65"
            stroke="#1b3a6b"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        <div className="why-items">
          {items.map((item, i) => (
            <div className="why-item" key={i}>
              <div className="circle-outer">
                <div className="circle-inner">
                  {item.solid ? (
                    <div className="circle-solid" />
                  ) : (
                    <img
                      src={item.img}
                      alt={item.title}
                      className="circle-img"
                    />
                  )}
                </div>
              </div>
              <h3 className="why-item-title">{item.title}</h3>
              <p className="why-item-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
