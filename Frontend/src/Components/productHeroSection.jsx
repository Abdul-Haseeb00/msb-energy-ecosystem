import React, { useState, useEffect } from "react";
import Product_HeroSection from "../assets/Product_Herosection.png";

const ProductHeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="w-full h-screen bg-slate-900" style={{ overflow: 'hidden' }}>
      {/* Main Banner */}
      <div
        className="relative w-full h-full flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-12 transition-opacity duration-1000"
        style={{
          background:
            "linear-gradient(to bottom, #bd5e32 10%, #7d5994 60%, #3e5896 100%)",
          opacity: isLoaded ? 1 : 0,
        }}
      >
        {/* Left Content */}
        <div
          className={`w-full lg:w-2/5 max-w-md mx-auto lg:mx-0 text-center lg:text-left transition-all duration-1000 delay-300 transform ${
            isLoaded ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
          }`}
        >
          <h1 className="text-white text-4xl sm:text-5xl md:text-5xl font-black leading-tight mb-8 tracking-tight">
            PURCHASE YOUR
            <br />
            CYLINDER NOW.
          </h1>
          <p className="text-white/80 text-sm md:text-base mb-8 leading-relaxed max-w-md mx-auto lg:mx-0 font-medium">
            Safe, reliable, and affordable LPG cylinders delivered to your doorstep. 
            Trusted by thousands of households across Pakistan for clean cooking energy.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <button className="bg-[#f97316] hover:bg-[#ea580c] text-white font-bold px-7 py-3 rounded-lg text-sm md:text-base shadow-lg transition-all hover:scale-105 active:scale-95">
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Image – Cylinder with 3D Orbital Rings */}
        <div
          className={`relative w-full lg:w-1/2 flex justify-center items-center h-full max-h-[60vh] lg:max-h-full transition-all duration-1000 delay-500 transform ${
            isLoaded ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {/* BACK arcs */}
          <div
            className="absolute inset-0 flex justify-center items-center pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <svg
              width="620"
              height="620"
              viewBox="-310 -310 620 620"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M -220 0 A 220 68 0 0 1 220 0"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
              <path
                d="M 0 -210 A 85 210 0 0 0 0 210"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Cylinder image */}
          <div
            className="relative flex items-center justify-center w-48 h-80 sm:w-56 sm:h-96 md:w-64 md:h-96"
            style={{ zIndex: 2 }}
          >
            {/* Core floor shadow */}
            <div
              className="absolute bottom-0 left-1/2 pointer-events-none"
              style={{
                zIndex: 1,
                width: "80%",
                height: "20px",
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)",
                filter: "blur(4px)",
                borderRadius: "50%",
                transform: "translate(-50%, 15px)",
              }}
            />
            {/* Soft ambient shadow */}
            <div
              className="absolute bottom-0 left-1/2 pointer-events-none"
              style={{
                zIndex: 0,
                width: "100%",
                height: "40px",
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.25) 0%, transparent 80%)",
                filter: "blur(12px)",
                borderRadius: "50%",
                transform: "translate(-50%, 10px)",
              }}
            />
            <img
              src={Product_HeroSection}
              alt="Gas Cylinder"
              className="relative w-full h-full object-contain transform -rotate-6 hover:-rotate-[12deg] transition-transform duration-500"
              style={{ filter: "drop-shadow(0 20px 15px rgba(0,0,0,0.3))" }}
            />
          </div>

          {/* FRONT arcs */}
          <div
            className="absolute inset-0 flex justify-center items-center pointer-events-none"
            style={{ zIndex: 3 }}
          >
            <svg
              width="620"
              height="620"
              viewBox="-310 -310 620 620"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 220 0 A 220 68 0 0 1 -220 0"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
              <path
                d="M 0 210 A 85 210 0 0 0 0 -210"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Promo Badge */}
        <div
          className={`absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-3 sm:p-4 max-w-[180px] sm:max-w-[200px] shadow-xl transition-all duration-700 delay-1000 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h4 className="text-black font-black text-xs mb-1 uppercase">
            GET UP TO 30% OFF
          </h4>
          <p className="text-gray-700 text-[11px] sm:text-xs leading-tight font-medium">
            You can get 30% off this product if you are buying now
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductHeroSection;