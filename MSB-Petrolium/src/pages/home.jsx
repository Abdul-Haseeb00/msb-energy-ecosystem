import React from "react";
import backgroundImage from "../assets/background.png";

const Home = () => {
  const scrollToAbout = () => {
    const element = document.getElementById("About Us");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", "/#About%20Us");
    }
  };

  return (
    <div
      id="Home"
      className="relative w-full min-h-[calc(100dvh-3.5rem)] flex items-center overflow-hidden scroll-mt-14 md:scroll-mt-16"
    >
      <div
        className="absolute inset-0 bg-cover bg-center z-[0]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Semi-transparent steel-blue overlay fading left to right */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(44,62,80,0.88) 0%, rgba(44,62,80,0.82) 50%, rgba(58,82,110,0.55) 50%, rgba(58,82,110,0.15) 50%, rgba(58,82,110,0.0) 50%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[2] px-12 py-14 max-w-xl">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-[1.1] tracking-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
          Welcome to{" "}
          <span className="text-[#4fa8e8] whitespace-nowrap relative inline-block">
            MSB PETROLEUM
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[#4fa8e8] to-transparent rounded-full" />
          </span>
        </h1>

        <p className="text-[26px] md:text-[30px] font-bold italic text-[#E55A00] mb-6 leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] tracking-wide">
          <span className="block transform hover:translate-x-2 transition-transform duration-300">
            Fueling the Future
          </span>
          <span className="block text-white font-extrabold not-italic text-[22px] md:text-[24px] mt-1 tracking-wider uppercase">
            with <span className="text-[#E55A00]">Excellence</span>
          </span>
        </p>

        <div className="relative pl-5 border-l-4 border-[#4fa8e8]/60">
          <p className="text-[17px] text-white/95 leading-relaxed max-w-sm text-justify font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
            MSB Petroleum is committed to providing high-quality petroleum
            supply, logistics, and energy solutions across Pakistan.
          </p>
        </div>

        {/* Explore More Button */}
        <div className="mt-8">
          <button
            onClick={scrollToAbout}
            className="group relative px-8 py-3 bg-[#E55A00] text-white font-bold text-sm tracking-widest uppercase rounded overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(229,90,0,0.5)] hover:scale-105 cursor-pointer"
          >
            <span className="relative z-10">Explore More</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff6a1a] to-[#E55A00] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
