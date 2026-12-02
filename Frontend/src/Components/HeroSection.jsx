import { ArrowRight } from "lucide-react";
import Home_Hero from "../Assets/Home_Hero_Section.png";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[550px] md:h-[650px] overflow-hidden">
      {/* Inline keyframes for fade-in-up */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
      `}</style>

      {/* Background Image */}
      <img
        src={Home_Hero}
        alt="MSB Energy Pakistan"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" aria-hidden="true" />

      {/* Centered Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center justify-center px-6">
        <div className="max-w-3xl text-center flex flex-col items-center">
          {/* Heading – fades in first */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6 text-white uppercase animate-fade-in-up">
            <span className="text-[#f97316]">ECON</span>{" "}
            <span className="text-indigo-600">LPG</span> WHICH
            <br />
            KEEPS YOU ALIVE
          </h1>

          {/* Subheading – fades in with slight delay */}
          <p className="text-gray-100 text-sm md:text-base lg:text-lg font-medium leading-relaxed max-w-2xl mb-10 mx-auto animate-fade-in-up delay-200">
            ECON LPG, the flagship brand of MSB Energy Pakistan (Pvt.) Limited,
            has rapidly earned a reputation as a trusted and reliable name in
            Pakistan's energy sector since its establishment in 2021.
          </p>

          {/* Explore Button – fades in last */}
          <a
            href="/about"
            className="inline-flex items-center gap-2 bg-[#f97316] hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-lg text-base transition-all duration-200 active:scale-95 shadow-lg shadow-orange-500/20 group animate-fade-in-up delay-400"
          >
            Explore
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}