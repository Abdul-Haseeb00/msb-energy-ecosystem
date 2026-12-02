import React from "react";
import { Link } from "react-router-dom";
import econLogo from "../assets/Logo.png";
import { MapPin, Mail, Phone } from "lucide-react";

/* ─── Static Data (unchanged but cleaned) ─── */
const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Product", to: "/product" },
  { label: "Location", to: "/location" },
  { label: "Contact", to: "/contact" },
];

const products = [
  { label: "LPG Cylinders", to: "/products/lpg-cylinders" },
  { label: "Bulk LPG Solutions", to: "/products/bulk-lpg-solutions" },
  { label: "LPG Accessories", to: "/products/lpg-accessories" },
  { label: "Commercial LPG", to: "/products/commercial-lpg" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    isStroke: true,
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

/* ─── Reusable sub-components ─── */
const Dot = () => (
  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
);

const ColHeading = ({ children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-bold text-white mb-2 tracking-wider">
      {children}
    </h3>
    <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
  </div>
);

export default function Footer() {
  return (
    <footer className="relative bg-[#161E3A] text-gray-300 overflow-hidden">
      {/* ─── SVG Background Overlay (CSS) ─── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.1' width='1440' height='560' preserveAspectRatio='none' viewBox='0 0 1440 560'%3E%3Cg mask='url(%23SvgjsMask1002)' fill='none'%3E%3Crect width='1440' height='560' x='0' y='0' fill='url(%23SvgjsLinearGradient1003)'%3E%3C/rect%3E%3Cpath d='M1440 0L911.87 0L1440 112.63z' fill='rgba(255, 255, 255, .1)'%3E%3C/path%3E%3Cpath d='M911.87 0L1440 112.63L1440 174.74L890.38 0z' fill='rgba(255, 255, 255, .075)'%3E%3C/path%3E%3Cpath d='M890.38 0L1440 174.74L1440 328.39L717.89 0z' fill='rgba(255, 255, 255, .05)'%3E%3C/path%3E%3Cpath d='M717.89 0L1440 328.39L1440 359.41999999999996L292.14 0z' fill='rgba(255, 255, 255, .025)'%3E%3C/path%3E%3Cpath d='M0 560L77.98 560L0 390.51z' fill='rgba(0, 0, 0, .1)'%3E%3C/path%3E%3Cpath d='M0 390.51L77.98 560L154.23000000000002 560L0 377.33z' fill='rgba(0, 0, 0, .075)'%3E%3C/path%3E%3Cpath d='M0 377.33L154.23000000000002 560L714.9300000000001 560L0 345.91999999999996z' fill='rgba(0, 0, 0, .05)'%3E%3C/path%3E%3Cpath d='M0 345.91999999999996L714.9300000000001 560L1074.76 560L0 200.90999999999997z' fill='rgba(0, 0, 0, .025)'%3E%3C/path%3E%3C/g%3E%3Cdefs%3E%3Cmask id='SvgjsMask1002'%3E%3Crect width='1440' height='560' fill='%23ffffff'%3E%3C/rect%3E%3C/mask%3E%3ClinearGradient x1='15.28%25' y1='-39.29%25' x2='84.72%25' y2='139.29%25' gradientUnits='userSpaceOnUse' id='SvgjsLinearGradient1003'%3E%3Cstop stop-color='%230e2a47' offset='0'%3E%3C/stop%3E%3Cstop stop-color='%2300459e' offset='1'%3E%3C/stop%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* ─── Content ─── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Col 1 – Logo & About */}
          <div className="flex flex-col">
            <div className="mb-6">
              <img
                src={econLogo}
                alt="ECON LPG Logo"
                className="h-12 w-auto object-contain brightness-0 invert" /* white logo */
              />
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs text-gray-400">
              ECON LPG, the flagship brand of MSB Energy Pakistan (Pvt.) Limited,
              is a trusted provider of clean and safe LPG solutions for homes and
              businesses.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {socials.map(({ label, href, icon, isStroke }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 transition-all duration-200 hover:text-orange-500 hover:border-orange-500 hover:bg-orange-500/10"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={isStroke ? "none" : "currentColor"}
                    stroke={isStroke ? "currentColor" : "none"}
                    strokeWidth={isStroke ? 2 : 0}
                  >
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 – Quick Links */}
          <div>
            <ColHeading>Quick Links</ColHeading>
            <ul className="space-y-3">
              {quickLinks.map(({ label, to }) => (
                <li key={label} className="flex items-center gap-3">
                  <Dot />
                  <Link
                    to={to}
                    className="text-sm font-medium text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Our Products */}
          <div>
            <ColHeading>Our Products</ColHeading>
            <ul className="space-y-3">
              {products.map(({ label, to }, i) => (
                <li key={`${label}-${i}`} className="flex items-center gap-3">
                  <Dot />
                  <Link
                    to={to}
                    className="text-sm font-medium text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 – Get in Touch */}
          <div>
            <ColHeading>Get in Touch</ColHeading>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-orange-500 shrink-0" />
                <span>
                  78-Al Razzaq Plaza First Floor, Chaklala Scheme 3, Rawalpindi
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-orange-500 shrink-0" />
                <a href="mailto:info@msb.com.pk" className="hover:text-orange-500 transition">
                  info@msb.com.pk
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-orange-500 shrink-0" />
                <a href="tel:+92511234567" className="hover:text-orange-500 transition">
                  +92 51 123 4567
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ─── Bottom Bar ─── */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2025 MSB Energy Pakistan. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-orange-500 transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-orange-500 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}