import Attock from "../assets/Attock.webp";
import Burshane from "../assets/Burshane.webp";
import FonGas from "../assets/FonGas.webp";
import JJVL from "../assets/JJVL.webp";
import Parco from "../assets/Parco.webp";
import Shell from "../assets/Shell.webp";
import "./trustedcustomer.css";

const logos = [Attock, Burshane, FonGas, JJVL, Parco, Shell];

export default function TrustedCustomers() {
  return (
    <div className="trusted-section">
      <div className="trusted-header">
        <span className="trusted-sub">TRUSTED</span>
        <h2 className="trusted-title">CUSTOMERS</h2>
      </div>
      <div className="ticker-wrapper">
        <div className="ticker-track">
          {[...logos, ...logos].map((src, i) => (
            <div className="ticker-item" key={i}>
              <img src={src} alt={`customer-${i}`} className="ticker-logo" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
