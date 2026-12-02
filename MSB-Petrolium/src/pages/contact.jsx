import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import banner from "../assets/contact.png";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    console.log(form);
  };

  const contactItems = [
    { icon: Phone, label: "Contact", detail: "+92-51-8359276" },
    { icon: Mail, label: "E-mail", detail: "coordination@msb.com.pk" },
    {
      icon: MapPin,
      label: "Our Address",
      detail: "Chaklala Scheme 3, Rawalpindi, Pakistan",
    },
  ];

  return (
    <div id="Contact" className="bg-[#f9fafb] py-16 px-4 sm:px-8 lg:px-16">
      {/* Banner */}
      <div className="flex justify-center mb-14">
        <img
          src={banner}
          alt="Looking for bulk fuel supply"
          className="max-w-xl w-full object-contain"
        />
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side */}
        <div>
          <p className="text-gray-500 text-base mb-10 max-w-sm leading-relaxed">
            Reach out for any inquiries, support, or to discuss how we can meet
            your industrial needs.
          </p>

          <div className="flex flex-col gap-8">
            {contactItems.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex items-start gap-4">
                {/* Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-[#1a3a6b] flex items-center justify-center shrink-0">
                  <Icon size={20} color="white" strokeWidth={1.8} />
                </div>
                {/* Text */}
                <div>
                  <p className="font-semibold text-gray-800 text-base">
                    {label}
                  </p>
                  <p className="text-gray-500 text-sm mt-0.5">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side — Form Card */}
        <div className="bg-white rounded-3xl shadow-md p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-7">Contact me</h2>

          {/* Name Row */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="firstName"
              placeholder="Enter first name"
              value={form.firstName}
              onChange={handleChange}
              className="w-full border-b border-gray-200 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#1a3a6b] bg-transparent"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Enter last name"
              value={form.lastName}
              onChange={handleChange}
              className="w-full border-b border-gray-200 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#1a3a6b] bg-transparent"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Enter your e-mail"
            value={form.email}
            onChange={handleChange}
            className="w-full border-b border-gray-200 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#1a3a6b] bg-transparent mb-4"
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone no."
            value={form.phone}
            onChange={handleChange}
            className="w-full border-b border-gray-200 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#1a3a6b] bg-transparent mb-4"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Write Message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            className="w-full border-b border-gray-200 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#1a3a6b] bg-transparent resize-none mb-8"
          />

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="border border-[#1a3a6b] text-[#1a3a6b] text-sm font-medium px-8 py-2.5 rounded-full hover:bg-[#1a3a6b] hover:text-white transition-colors duration-300 hover: cursor-pointer"
          >
            Submit Message
          </button>
        </div>
      </div>
    </div>
  );
}
