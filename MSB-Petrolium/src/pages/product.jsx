import React from "react";
import { Fuel, Droplets, Wrench } from "lucide-react";
import product from "../assets/Product.png";

export default function Products() {
  const products = [
    {
      id: 1,
      title: "PETROLEUM",
      icon: Fuel,
      description:
        "Petroleum consists of hydrocarbons of various molecular weights and other organic compounds. The name petroleum covers both naturally occurring unprocessed crude oil and petroleum products that are made up of refined crude oil.",
      highlighted: false,
    },
    {
      id: 2,
      title: "DIESEL FUEL",
      icon: Droplets,
      description:
        "Diesel fuel is the common term for the distillate fuel oil sold for use in motor vehicles that use the compression ignition engine named for its inventor, German engineer Rudolf Diesel.",
      highlighted: true,
    },
    {
      id: 3,
      title: "LUBRICANT OIL",
      icon: Wrench,
      description:
        "Lubricating oil, sometimes simply called lubricant/lube, is a class of oils used to reduce the friction, heat, and wear between mechanical components that are in contact with each other.",
      highlighted: false,
    },
  ];

  return (
    <div
      id="Products"
      className="min-h-screen bg-[#f9fafb] py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      {/* Decorative Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00488C] rounded-full filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-5"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section with Product Image */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <img
              src={product}
              alt="Our Product"
              className="relative w-full max-w-xl object-contain"
            />
          </div>
        </div>

        {/* Cards Grid - Center card slightly larger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-center">
          {/* Left Card - Small */}
          <div className="md:scale-95 md:origin-right transition-all duration-300">
            {products[0] && (
              <div className="group relative">
                <div className="relative h-full rounded-2xl p-6 sm:p-7 bg-white text-gray-700 shadow-md hover:shadow-lg transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-[#00488C] transition-transform duration-300 group-hover:scale-105">
                    {React.createElement(products[0].icon, {
                      size: 28,
                      strokeWidth: 1.5,
                    })}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-800">
                    {products[0].title}
                  </h3>

                  {/* Description */}
                  <p className="leading-relaxed text-xs sm:text-sm text-gray-600">
                    {products[0].description}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div className="mt-4 h-1 w-8 rounded-full bg-blue-200 transition-all duration-300 group-hover:w-full"></div>
                </div>
              </div>
            )}
          </div>

          {/* Center Card - Highlighted */}
          <div className="md:scale-105 md:origin-center transition-all duration-300">
            {products[1] && (
              <div className="group relative">
                {/* Card Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#00488C] to-blue-400 rounded-2xl filter blur-xl opacity-25 group-hover:opacity-35 transition-opacity duration-300"></div>

                {/* Card */}
                <div className="relative h-full rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#00488C] to-blue-500 text-white shadow-lg transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/20 text-white transition-transform duration-300 group-hover:scale-105">
                    {React.createElement(products[1].icon, {
                      size: 28,
                      strokeWidth: 1.5,
                    })}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-white">
                    {products[1].title}
                  </h3>

                  {/* Description */}
                  <p className="leading-relaxed text-xs sm:text-sm text-blue-50 text-opacity-90">
                    {products[1].description}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div className="mt-4 h-1 w-8 rounded-full bg-white bg-opacity-40 transition-all duration-300 group-hover:w-full"></div>
                </div>
              </div>
            )}
          </div>

          {/* Right Card - Small */}
          <div className="md:scale-95 md:origin-left transition-all duration-300">
            {products[2] && (
              <div className="group relative">
                <div className="relative h-full rounded-2xl p-6 sm:p-7 bg-white text-gray-700 shadow-md hover:shadow-lg transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-[#00488C] transition-transform duration-300 group-hover:scale-105">
                    {React.createElement(products[2].icon, {
                      size: 28,
                      strokeWidth: 1.5,
                    })}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-800">
                    {products[2].title}
                  </h3>

                  {/* Description */}
                  <p className="leading-relaxed text-xs sm:text-sm text-gray-600">
                    {products[2].description}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div className="mt-4 h-1 w-8 rounded-full bg-blue-200 transition-all duration-300 group-hover:w-full"></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
