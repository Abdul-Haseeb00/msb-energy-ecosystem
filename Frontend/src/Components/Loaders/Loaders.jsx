import React from "react";

export default function OrangeDotsLoader({ size = "base" }) {
  const dotSize =
    size === "sm" ? "w-2 h-2" : size === "lg" ? "w-4 h-4" : "w-3 h-3";

  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`${dotSize} rounded-full bg-[#f97316] animate-bounce`}
        style={{ animationDelay: "0s" }}
      ></span>
      <span
        className={`${dotSize} rounded-full bg-[#f97316] animate-bounce`}
        style={{ animationDelay: "0.2s" }}
      ></span>
      <span
        className={`${dotSize} rounded-full bg-[#f97316] animate-bounce`}
        style={{ animationDelay: "0.4s" }}
      ></span>
    </div>
  );
}