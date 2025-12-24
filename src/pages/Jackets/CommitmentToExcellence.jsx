import React, { useState } from "react";
import {
  ShieldCheck,
  CloudRainWind,
  WashingMachine,
  Paintbrush,
  Shirt,
} from "lucide-react";
import EnquiryPopup from "../../forms/EnquiryPopup";

const CommitmentToExcellence = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

 const features = [
  {
    icon: ShieldCheck,
    title: "Industrial-Grade Fabric",
    description:
      "High-durability materials designed to withstand frequent use, friction, and repeated washing.",
    delay: "100",
  },
  {
    icon: CloudRainWind,
    title: "All-Season Wearability",
    description:
      "Balanced insulation and breathability suitable for varied working and institutional environments.",
    delay: "200",
  },
  {
    icon: WashingMachine,
    title: "Low Maintenance",
    description:
      "Easy-care fabrics that retain shape, color, and finish after multiple wash cycles.",
    delay: "300",
  },
  {
    icon: Paintbrush,
    title: "Brand & Color Customisation",
    description:
      "Available in institution-specific colors with options for logos, embroidery, and branding.",
    delay: "400",
  },
  {
    icon: Shirt,
    title: "Professional Finish",
    description:
      "Wrinkle-resistant construction that maintains a neat and uniform appearance throughout the day.",
    delay: "500",
  },
];


  return (
    <section
      className="relative py-16 bg-white overflow-hidden"
    >
      {/* Blue Glow 
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#2563eb]/20 blur-3xl rounded-full"></div>*/}

      {/* Soft White Glow
      <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-white/20 blur-3xl rounded-full"></div> */}

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 text-center z-10">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-black 
        bg-gradient-to-r from-[#2563eb] to-[#0b3a91]
        bg-clip-text text-transparent mb-4">
          Built for Institutional Performance

        </h2>

        {/* Line */}
        <div className="w-24 h-1.5 bg-gradient-to-r from-[#2563eb] to-[#c9a759] mx-auto 
        mb-12 rounded-full"></div>

        {/* Paragraph */}
        <p className="text-gray-700 text-lg md:text-xl mb-20 max-w-4xl mx-auto
         leading-snug font-inter">
          Every Bulk Bridge jacket and coat is engineered for institutional use —
combining durable fabrics, consistent sizing, and low-maintenance finishes.
Our outerwear solutions are designed to meet the expectations of corporates,
institutions, and large-scale uniform programs where quality and reliability
matter most.

        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center p-6 md:p-8 
              bg-white hover:bg-[#0d1b3a] rounded-xl shadow-xl border border-[#2563eb]
              
              transition-all duration-500 transform hover:scale-[1.03] hover:shadow-2xl"
              data-aos="fade-up"
              data-aos-delay={item.delay}
            >
              <item.icon className="w-10 h-10 text-[#c9a759] 
              group-hover:text-white transition-colors duration-300 mb-4" />

              <h3 className="text-lg font-bold text-black 
              group-hover:text-white/90 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 group-hover:text-gray-300 mt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => setIsPopupOpen(true)}
          className="mt-20 px-8 py-3 text-lg font-semibold 
        bg-black  text-white rounded-full shadow-lg 
        hover:bg-black/90 transition-all duration-300 transform hover:-translate-y-0.5">
          Get Bulk Quote for Jackets →
        </button>
      </div>

      <EnquiryPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        defaultCategory="Fabric"
      />
    </section>
  );
};

export default CommitmentToExcellence;
