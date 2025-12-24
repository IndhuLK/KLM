import React, { useEffect, useState, useRef } from "react";
import {
  Send,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Truck,
  Factory,
  Play,
} from "lucide-react";
import QuoteRequestForm from "../../forms/QuoteRequestForm";

import EnquiryPopup from "../../forms/EnquiryPopup";

const SchoolShoes = () => {
  const PRIMARY_NAVY = "#0f172a";
  const ACCENT_BLUE = "#2563eb";

  // Slider State
  const slides = [
    { img: "/src/assets/red-shoe.png" },
    { img: "/src/assets/yellow1.png" },
    { img: "/src/assets/shoe2.png" },
    { img: "/src/assets/running-shoe.png" },
  ];

  const [active, setActive] = useState(0);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, []);

  const startAutoplay = () => {
    intervalRef.current = setInterval(() => {
      setActive((p) => (p + 1) % slides.length);
    }, 4000);
  };

  const stopAutoplay = () => clearInterval(intervalRef.current);

   const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-white font-inter min-h-[90vh] flex items-center">
      {/* Background - Clean Industrial */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-slate-50 z-0 border-l border-slate-100 hidden lg:block"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-12 w-full z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* LEFT CONTENT - Industrial/Corporate Style */}
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-md">
                Institutional Supply
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-slate-900 font-poppins">
                Industrial-Grade Footwear, Built for <br />
                <span className="text-blue-600">Bulk Distribution.</span>
              </h1>
              <div className="mt-6 flex flex-col gap-1">
                <p className="text-lg text-slate-600 font-medium max-w-xl mx-auto lg:mx-0">
                  Reliable institutional footwear solutions for schools,
                  corporates, factories, and large organizations.
                </p>
                <p className="text-sm text-slate-500 max-w-lg mx-auto lg:mx-0">
                  Engineered for durability and all-day comfort. Sourced
                  directly from manufacturers for competitive bulk pricing.
                </p>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              {[
                {
                  icon: <ShieldCheck size={20} />,
                  title: "Certified Durability",
                  text: "ISO-Compliant Quality",
                },
                {
                  icon: <Factory size={20} />,
                  title: "Factory Direct",
                  text: "Low MOQ available",
                },
                {
                  icon: <Truck size={20} />,
                  title: "Bulk Logistics",
                  text: "Pan-India Delivery",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center lg:items-start gap-2 group"
                >
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div className="text-center lg:text-left">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-white bg-[#0f172a] hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 tracking-wide"
              >
                Get Bulk Quote
                <Send size={18} className="rotate-45" />
              </button>

              <button className="inline-flex items-center justify-center gap-2
               px-8 py-4 rounded-lg font-bold text-slate-700 bg-white 
               border border-slate-300 hover:bg-slate-50
                hover:text-slate-900 transition-all duration-300"
                onClick={() => setIsPopupOpen(true)}>
                View Catalogue
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* RIGHT — SLIDER (Clean & Professional) */}
          <div className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px] flex items-center justify-center">
            {/* Background Circle for product focus */}
            <div className="absolute w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-white rounded-full border border-slate-100 shadow-2xl shadow-blue-900/5"></div>

            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out
                  ${
                    active === index
                      ? "opacity-100 scale-100 z-20"
                      : "opacity-0 scale-95 z-10"
                  }`}
              >
                <img
                  src={slide.img}
                  alt="Institutional Footwear for Bulk Supply"
                  className="w-[80%] max-w-[500px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rotate-[-12deg]"
                />
              </div>
            ))}

            {/* Slider Controls */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 mb-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active === index
                      ? "w-8 bg-blue-600"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <EnquiryPopup
              open={isPopupOpen}
              onOpenChange={setIsPopupOpen}
              defaultCategory="Sports Wear"
            />
    </section>
  );
};

export default SchoolShoes;
