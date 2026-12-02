import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Petrol from "../assets/petrol.jpg";
import Meeting from "../assets/About-1.jpg";
import Bouser from "../assets/About-2.jpeg";

export default function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const sliderImages = [
    {
      src: Petrol,
      alt: "MSB Petroleum Platform",
      title: "State-of-the-art Facilities",
    },
    {
      src: Meeting,
      alt: "Petroleum Distribution",
      title: "Reliable Distribution Network",
    },
    {
      src: Bouser,
      alt: "Energy Solutions",
      title: "Innovative Energy Solutions",
    },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, sliderImages.length]);

  useEffect(() => {
    const timer = setTimeout(() => setIsAutoPlay(true), 10000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length,
    );
    setIsAutoPlay(false);
  };

  return (
    <section
      id="About Us"
      className="bg-gradient-to-b from-[#f9fafb] to-white scroll-mt-14"
    >
      {/* ── Main Content: Fits within initial viewport ── */}
      <div className="min-h-[calc(100dvh-3.5rem)] flex flex-col justify-center py-6 md:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Image Slider */}
            <div className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-br from-[#00488C]/10 to-[#4fa8e8]/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                  <div className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80">
                    {sliderImages.map((image, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          index === currentSlide ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-5">
                          <h3 className="text-white text-lg md:text-xl font-semibold">
                            {image.title}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-900 p-1.5 rounded-full shadow-md transition-all duration-200 hover:scale-110"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-900 p-1.5 rounded-full shadow-md transition-all duration-200 hover:scale-110"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={20} />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {sliderImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 rounded-full ${
                          index === currentSlide
                            ? "bg-white w-6 h-1.5"
                            : "bg-white/50 w-1.5 h-1.5 hover:bg-white/80"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[#00488C] font-semibold text-xs md:text-sm tracking-wider uppercase">
                  About Us
                </span>
                <div className="h-0.5 w-6 bg-[#00488C] rounded-full" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                About <span className="text-[#00488C]">MSB Petroleum</span>
              </h2>

              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-5">
                MSB Petroleum is one of Pakistan's most trusted energy
                providers, delivering reliable fuel supply, logistics, and
                energy solutions to industries and communities nationwide.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  {
                    title: "Quality Assurance",
                    desc: "Committed to delivering premium fuel and energy products with strict quality control standards.",
                  },
                  {
                    title: "Safety First",
                    desc: "Industry-leading safety protocols and environmental responsibility in all operations.",
                  },
                  {
                    title: "Nationwide Network",
                    desc: "Extensive distribution infrastructure reaching every corner of the country.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3 items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00488C]/15 flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-[#00488C]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Section: Below the fold ── */}
      <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200 bg-white/60">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#00488C] mb-1">
                20+
              </div>
              <p className="text-gray-600">Years of Excellence</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#00488C] mb-1">
                50+
              </div>
              <p className="text-gray-600">Industry Partners</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#00488C] mb-1">
                500K+
              </div>
              <p className="text-gray-600">Customers Served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
