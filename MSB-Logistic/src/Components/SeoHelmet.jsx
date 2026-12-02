import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const sectionMeta = {
  "/": {
    title: "MSB Logistics – Reliable Petroleum Transportation",
    description:
      "Welcome to MSB Logistics. Safe, reliable, and efficient petroleum transportation across Pakistan.",
  },
  "/about-us": {
    title: "About Us – MSB Logistics",
    description:
      "Learn about MSB Logistics, a division of MSB Energy, dedicated to safe fuel transportation with a modern fleet.",
  },
  "/service": {
    title: "Our Services – MSB Logistics",
    description:
      "Real-time tracking, fleet management, safety compliance, and fuel transport services across Pakistan.",
  },
  "/works": {
    title: "Our Recent Work – MSB Logistics",
    description:
      "See how MSB Logistics operates its fleet, manages marketing, and maintains nationwide coverage.",
  },
  "/contact": {
    title: "Contact Us – MSB Logistics",
    description:
      "Get in touch with MSB Logistics for your petroleum transportation needs. Call, email, or visit us.",
  },
};

const SeoHelmet = () => {
  const location = useLocation();
  const meta = sectionMeta[location.pathname] || sectionMeta["/"];
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
    </Helmet>
  );
};

export default SeoHelmet;
