import { Helmet } from "react-helmet-async";
import { useActiveSection } from "../context/ActiveSectionContext";

const metadata = {
  Home: {
    title: "MSB Petroleum | Leading Energy Solutions in Pakistan",
    description:
      "MSB Petroleum provides high-quality petroleum supply, logistics, and energy solutions across Pakistan. Fueling the future with excellence.",
    keywords: "MSB Petroleum, fuel supply, energy solutions Pakistan",
  },
  "About Us": {
    title: "About MSB Petroleum | Trusted Energy Provider in Pakistan",
    description:
      "Learn about MSB Petroleum – a reliable energy provider delivering fuel, logistics, and sustainable solutions nationwide.",
    keywords: "about MSB, petroleum company Pakistan, energy provider",
  },
  Service: {
    title: "Our Services | MSB Petroleum - Logistics & Supply",
    description:
      "MSB Petroleum offers nationwide petroleum supply, logistics support, and sustainable energy solutions across Pakistan.",
    keywords: "Petroleum Supply, Logistics, Energy Solutions, Fuel Delivery",
  },
  Products: {
    title: "Our Products | MSB Petroleum - Diesel, Lubricants & More",
    description:
      "Explore MSB Petroleum's range of high-quality energy products including Diesel Fuel, Petroleum, and Lubricant Oils.",
    keywords: "Petroleum, Diesel Fuel, Lubricant Oil, Energy Solutions",
  },
  Contact: {
    title: "Contact Us | MSB Petroleum - Inquiries & Support",
    description:
      "Get in touch with MSB Petroleum for inquiries, support, or to discuss bulk fuel supply and energy solutions in Pakistan.",
    keywords:
      "Contact MSB Petroleum, Fuel Supply Inquiry, Energy Solutions Contact",
  },
};

export default function SeoHelmet() {
  const { activeSection } = useActiveSection();
  const data = metadata[activeSection] || metadata.Home;

  const canonical =
    typeof window !== "undefined"
      ? window.location.origin + "/"
      : "https://yourdomain.com/";

  return (
    <Helmet>
      <title>{data.title}</title>
      <meta name="description" content={data.description} />
      <meta name="keywords" content={data.keywords} />
    </Helmet>
  );
}
