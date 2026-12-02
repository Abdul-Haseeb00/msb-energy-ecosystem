import React from "react";
import "./subPages.css";

const Fleet = () => {
  return (
    <section className="sub-page">
      <h2 className="sub-page__title">OUR FLEET</h2>
      <p className="sub-page__intro">
        We operate a dedicated fleet of 50+ vehicles across Pakistan,
        complemented by units on rental and contract. Every vehicle is
        coordinated by COO Yasir Arafat, ensuring smooth movement at stations
        nationwide.
      </p>

      <div className="sub-page__details">
        <div className="detail-block">
          <h3>Fleet Strength</h3>
          <p>50+ owned vehicles + rental &amp; contract units</p>
        </div>
        <div className="detail-block">
          <h3>Coverage</h3>
          <p>Nationwide stations across Pakistan</p>
        </div>
        <div className="detail-block">
          <h3>Coordination</h3>
          <p>Centralized oversight by COO Yasir Arafat</p>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
