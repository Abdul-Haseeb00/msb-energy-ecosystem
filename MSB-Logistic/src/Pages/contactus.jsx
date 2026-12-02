import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .contact-wrapper {
    font-family: "DM Sans", sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #f0f4f8;
    padding: 14px;
  }

  .contact-card {
    background: #fff;
    border-radius: 14px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
    display: flex;
    gap: 48px;
    padding: 40px 48px;
    width: 100%;
  }

  /* LEFT SIDE */
  .contact-form-section {
    flex: 1.1;
    display: flex;
    flex-direction: column;
  }

  .section-title {
    font-size: 1.55rem;
    font-weight: 600;
    color: #1a4f96;
    margin-bottom: 22px;
    text-align: center;
  }

  .form-group {
    margin-bottom: 14px;
  }

  .form-input,
  .form-textarea {
    width: 100%;
    padding: 11px 15px;
    border: 1.5px solid #d1dce8;
    border-radius: 7px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.92rem;
    color: #333;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: #fff;
    resize: none;
  }

  .form-input::placeholder,
  .form-textarea::placeholder {
    color: #a0b0c0;
  }

  .form-input:focus,
  .form-textarea:focus {
    border-color: #1a4f96;
    box-shadow: 0 0 0 3px rgba(26,79,150,0.1);
  }

  .form-textarea {
    height: 110px;
  }

  .submit-btn {
    width: 100%;
    padding: 13px;
    background: #1a4f96;
    color: #fff;
    border: none;
    border-radius: 7px;
    font-family: 'Nunito', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 6px;
    transition: background 0.2s, transform 0.1s;
    letter-spacing: 0.3px;
  }

  .submit-btn:hover {
    background: #163d78;
  }

  .submit-btn:active {
    transform: scale(0.98);
  }

  /* DIVIDER */
  .divider {
    width: 1px;
    background: #e4ecf4;
    align-self: stretch;
    margin: 8px 0;
  }

  /* RIGHT SIDE */
  .contact-details-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .details-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1a4f96;
    margin-bottom: 26px;
  }

  .detail-item {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    font-size: 0.95rem;
    font-weight: 600;
    color: #1e2d3d;
  }

  .detail-icon {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1.15rem;
  }

  /* Icon colors */
  .icon-phone { color: #25d366; }
  .icon-email { color: #1a4f96; }
  .icon-clock { color: #e07b39; }
  .icon-location { color: #e53935; }

  @media (max-width: 580px) {
    .contact-card {
      flex-direction: column;
      gap: 28px;
      padding: 28px 20px;
    }
    .divider { display: none; }
  }
`;

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="contact-wrapper">
        <div className="contact-card">
          {/* Form */}
          <div className="contact-form-section">
            <h2 className="section-title">Contact Us</h2>
            <div className="form-group">
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea
                className="form-textarea"
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button className="submit-btn" onClick={handleSubmit}>
              Send Message
            </button>
          </div>

          <div className="divider" />

          {/* Details */}
          <div className="contact-details-section">
            <h3 className="details-title">Contact Details</h3>

            <div className="detail-item">
              <span className="detail-icon icon-phone">
                <PhoneIcon />
              </span>
              +92-51-8359276
            </div>
            <div className="detail-item">
              <span className="detail-icon icon-email">
                <EmailIcon />
              </span>
              coordination@msb.com.pk
            </div>
            <div className="detail-item">
              <span className="detail-icon icon-clock">
                <ClockIcon />
              </span>
              6 days a week: 9am - 5pm
            </div>
            <div className="detail-item">
              <span className="detail-icon icon-location">
                <LocationIcon />
              </span>
              Chaklala Scheme 3, Rawalpindi, Pakistan
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
