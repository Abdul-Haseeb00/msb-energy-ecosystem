import React from "react";
import "./subPages.css";

const Management = () => {
  return (
    <section className="sub-page">
      <h2 className="sub-page__title">MANAGEMENT</h2>
      <p className="sub-page__intro">
        The company is led by Malik Sher Baz and managed by his son Yasir Arafat
        as COO. Dedicated representatives are stationed in key regions—Makori,
        Nashpa, Adhi, PARCO, Bobi, and Kunnar—for hands-on operational
        oversight.
      </p>

      <div className="sub-page__details">
        <div className="detail-block">
          <h3>Leadership</h3>
          <p>
            <strong>Malik Sher Baz</strong> – Founder &amp; CEO
          </p>
          <p>
            <strong>Yasir Arafat</strong> – COO
          </p>
        </div>
        <div className="detail-block">
          <h3>Operational Regions</h3>
          <ul>
            <li>Makori</li>
            <li>Nashpa</li>
            <li>Adhi</li>
            <li>PARCO</li>
            <li>Bobi</li>
            <li>Kunnar</li>
          </ul>
        </div>
        <div className="detail-block">
          <h3>On‑ground Oversight</h3>
          <p>
            Dedicated representatives ensure real-time control at every key
            station.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Management;
