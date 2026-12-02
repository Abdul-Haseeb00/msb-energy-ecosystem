import React from "react";
import { Fuel, Truck, Zap } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      number: "01",
      title: "Petroleum Supply",
      icon: Fuel,
      description: "Reliable fuel delivery & bulk supply solutions.",
    },
    {
      id: 2,
      number: "02",
      title: "Logistics",
      icon: Truck,
      description: "Nationwide fleet support & transport services.",
    },
    {
      id: 3,
      number: "03",
      title: "Energy Solutions",
      icon: Zap,
      description: "Sustainable energy initiatives for the future",
    },
  ];

  return (
    <div
      id="Service"
      className="min-h-screen bg-[#f9fafb] py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      {/* Decorative Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00488C] rounded-full filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-5"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#111827] mb-2">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            Reliable energy and logistics solutions across Pakistan.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 mt-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group text-center transition-all duration-300 p-6 rounded-2xl hover:bg-white hover:shadow-lg"
              >
                {/* Number Circle */}
                <div className="flex justify-center mb-4 cursor-pointer">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#00488C] rounded-full filter blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#00488C] to-blue-500 flex items-center justify-center shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                      <span className="text-2xl font-bold text-white">
                        {service.number}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-4 text-[#111827] group-hover:text-[#00488C] transition-colors duration-300">
                  <IconComponent
                    size={36}
                    className="mx-auto"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-3 group-hover:text-[#00488C] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#111827] text-sm sm:text-base leading-relaxed group-hover:text-[#00488C] transition-colors duration-300">
                  {service.description}
                </p>

                {/* Bottom Accent Line */}
                <div className="mt-4 h-1 w-0 mx-auto bg-gradient-to-r from-[#00488C] to-blue-400 rounded-full group-hover:w-12 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
