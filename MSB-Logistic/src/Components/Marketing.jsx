import React from "react";
import "./subPages.css";

const Marketing = () => {
  return (
    <section className="sub-page">
      <h2 className="sub-page__title">MARKETING</h2>
      <p className="sub-page__intro">
        Our marketing efforts combine targeted promotions, press releases, and
        multi-channel advertising to build brand awareness. We market complete
        logistics services—transport, warehousing, and distribution—to grow our
        customer base.
      </p>

      <div className="sub-page__details">
        <div className="detail-block">
          <h3>Channels</h3>
          <ul>
            <li>Targeted promotions</li>
            <li>Press releases</li>
            <li>Multi-channel advertising</li>
          </ul>
        </div>
        <div className="detail-block">
          <h3>Marketed Services</h3>
          <ul>
            <li>Transport</li>
            <li>Warehousing</li>
            <li>Distribution</li>
          </ul>
        </div>
        <div className="detail-block">
          <h3>Objective</h3>
          <p>Expand customer base through integrated logistics solutions</p>
        </div>
      </div>
    </section>
  );
};

export default Marketing;
