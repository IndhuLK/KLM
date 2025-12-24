import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Palette, Package, Sun, Ruler, Backpack } from "lucide-react";

import cap from "/src/assets/caps.png";
import belt from "/src/assets/belt.png";
import bag from "/src/assets/bag.png";
import socks1 from "/src/assets/socks5.png";

// 🎨 New Brand Colors
const BLUE = "#2563eb";
const GOLD = "#c9a759";
const BLACK = "#1A1A1A";

const UniformAccessories = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  const bottomCards = [
    {
      title: "Institutional Caps",
      desc: "Durable caps designed for outdoor duty, logistics teams, and institutional uniforms. Supports embroidery and branding consistency across departments.",
      img: cap,
      icon: Sun,
      alt: "School Cap",
      anim: "fade-up",
    },
    {
      title: "Industrial-Grade Belts",
      desc: "Heavy-duty belts engineered for long-term daily use. Size-adjustable, uniform-compliant, and suitable for corporate and institutional wear.",
      img: belt,
      icon: Ruler,
      alt: "Adjustable Belt",
      anim: "fade-up",
    },
    {
      title: "Institutional Utility Bags",
      desc: "High-capacity bags suitable for institutional staff, field teams, and student distribution programs. Custom branding and bulk fulfillment supported.",
      img: bag,
      icon: Backpack,
      alt: "School Bag",
      anim: "fade-up",
    },
  ];

  return (
    <section
      className="py-10 px-6 md:px-16 font-poppins relative overflow-hidden 
      bg-gradient-to-br from-[#2563eb]/10 via-white to-[#c9a759]/10"
    >
      {/* ----------------- TOP SECTION ----------------- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-12" data-aos="fade-right">
          {/* BLOCK 1 */}
          <div className="flex items-start gap-4">
            {/* ICON */}
            <Sun className="w-10 h-10 text-[#c9a759] flex-shrink-0 " />

            {/* TEXT CONTENT */}
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-poppins">
                Brand & Institutional Color Alignment
              </h2>
              <p className="text-gray-600 leading-relaxed font-inter">
                Available in standardized institutional and corporate color
                palettes. Accessories are designed to align seamlessly with
                approved uniform specifications and brand guidelines.
              </p>
            </div>
          </div>

          {/* BLOCK 2 */}
          <div className="flex items-start gap-4 mt-10">
            {/* ICON */}
            <Package className="w-10 h-10 text-[#c9a759] flex-shrink-0" />

            {/* TEXT CONTENT */}
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-poppins">
                Bulk Packaging & Inventory Efficiency
              </h2>
              <p className="text-gray-600 leading-relaxed font-inter">
                Accessories are supplied in bulk-ready packaging with clear size labeling and SKU segregation, enabling efficient inventory management and large-scale distribution.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className="flex justify-center lg:justify-end"
          data-aos="fade-left"
        >
          <div className="w-full max-w-xs md:max-w-sm lg:max-w-md">
            <img
              src={socks1}
              className="w-full h-auto rounded-2xl shadow-lg object-contain"
              alt="Institutional Socks"
            />
          </div>
        </div>
      </div>

      {/* ----------------- BOTTOM TITLE ----------------- */}
      <h2
        className="text-3xl md:text-5xl font-extrabold text-center mt-24 mb-12 font-poppins 
        bg-gradient-to-r from-[#2563eb] to-[#c9a759] bg-clip-text text-transparent"
        data-aos="fade-up"
      >
        Essential Institutional Uniform Accessories
      </h2>

      {/* ----------------- BOTTOM CARDS GRID ----------------- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {bottomCards.map((card, index) => (
          <div
            key={index}
            className="group relative bg-[#0B2C6B] rounded-3xl p-8 shadow-md 
      hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 text-white"
            data-aos={card.anim}
            data-aos-delay={index * 150}
          >
            <div className="flex items-center justify-between">
              {/* -------- LEFT SIDE TEXT -------- */}
              <div className="w-1/2 pr-4">
                <h3 className="text-lg font-bold leading-snug">{card.title}</h3>
                <p className="text-sm mt-2 opacity-90">{card.desc}</p>
              </div>

              {/* -------- RIGHT SIDE IMAGE WITH WAVY BORDER -------- */}
              <div className="w-1/2 flex justify-end">
                <div
                  className="relative bg-white p-3 rounded-[28px] shadow-lg
              transition-all duration-500 group-hover:scale-110"
                >
                  {/* wavy blob border */}
                  <div
                    className="absolute inset-0 bg-white rounded-[28px] 
                  blur-xl opacity-40"
                  ></div>

                  <img
                    src={card.img}
                    alt={card.alt}
                    className="relative w-20 h-20 object-contain z-10"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UniformAccessories;
