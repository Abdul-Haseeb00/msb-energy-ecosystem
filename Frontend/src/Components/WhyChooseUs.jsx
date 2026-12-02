import React, { useState, useEffect, useRef } from "react";

// ─── useInView hook ─────────────────────────────
function useInView(options = { threshold: 0.15, triggerOnce: true }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options.triggerOnce) observer.unobserve(ref.current);
        }
      },
      { threshold: options.threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options.threshold, options.triggerOnce]);

  return [ref, inView];
}

export default function WhyChooseUs() {
  const [sectionRef, sectionInView] = useInView({ threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 md:py-24 px-6 lg:px-8 overflow-hidden"
    >
      {/* ── Inline keyframes ── */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .why-choose-animate {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .why-choose-animate.delay-200 { animation-delay: 0.2s; }
        .why-choose-animate.delay-400 { animation-delay: 0.4s; }
      `}</style>

      {/* ── Background (gradient + subtle pattern) ── */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#f97316] via-[#4c3b32] to-[#1e264d]">
        {/* optional soft grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ── Left Text ── */}
          <div
            className={`text-white space-y-6 ${
              sectionInView ? "why-choose-animate" : ""
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Why Choose ECON LPG?
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-100 font-medium">
              <p>
                ECON LPG, the flagship brand of MSB Energy Pakistan (Pvt.)
                Limited, has rapidly earned a reputation as a trusted and
                reliable name in Pakistan's energy sector since its
                establishment in 2021.
              </p>
              <p>
                Choosing ECON LPG means choosing a brand that places the highest
                priority on safety, quality, and customer satisfaction. With
                strict adherence to international safety standards and regular
                quality checks, ECON ensures that every cylinder delivered meets
                the highest benchmarks of reliability.
              </p>
              <p>
                Backed by a strong and growing distribution network, ECON LPG
                guarantees consistent supply and timely delivery across urban
                and rural areas alike, eliminating the uncertainty often
                associated with traditional fuel sources.
              </p>
            </div>
          </div>

          {/* ── Right Image ── */}
          <div
            className={`relative group ${
              sectionInView ? "why-choose-animate delay-200" : ""
            }`}
          >
            {/* Glass effect backdrop */}
            <div className="absolute -inset-2 bg-white/10 rounded-3xl blur-lg transition duration-500 group-hover:bg-white/20" />
            <div className="absolute -inset-4 bg-white/5 rounded-3xl blur-md" />

            <img
              src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80"
              alt="ECON LPG Storage Tank"
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-video lg:aspect-square xl:aspect-video border border-white/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}