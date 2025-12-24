import React, { useState } from "react";
import trackImg from "/src/assets/cap.png";
import boysport from "/src/assets/boysport.png";
import teeImg from "/src/assets/shoe.png";
import EnquiryPopup from "../../forms/EnquiryPopup";

const SportsCollection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const collections = [
    {
      id: 1,
      title: "Performance Sports Shoes",
      desc: "Engineered for grip, comfort, and durability — designed for institutional teams, corporate fitness programs, training facilities, and long-hour active use.",
      img: teeImg,
      delay: 0,
    },
    {
      id: 2,
      title: "Institutional Sportswear & Active Appare",
      desc: "Breathable, stretch-ready, and lightweight apparel crafted for corporate teams, institutions, academies, and organized training environments.",
      img: boysport,
      delay: 100,
    },
    {
      id: 3,
      title: "Sports Accessories — Caps & Belts",
      desc: "Durable, functional accessories designed for institutional teams, corporate events, and uniform programs where consistency and comfort matter.",
      img: trackImg,
      delay: 200,
    },
  ];

  // NEW BLUE + GOLD THEME COLORS
  const PRIMARY_BLUE = "#2563eb";
  const SOFT_GOLD = "#c9a759";

  return (
    <section className="relative py-28 overflow-hidden bg-white">
      {/* 🔷 Blue Right-Side Chevron */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none z-0"
        style={{
          backgroundColor: PRIMARY_BLUE,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 50% 100%)",
        }}
      ></div>

      {/* 🟡 Soft Gold Circle Glow */}
      <div
        className="absolute bottom-[-150px] left-[-150px] w-80 h-80  
        bg-opacity-30 rounded-full blur-[100px] z-0"
        style={{ backgroundColor: SOFT_GOLD }}
      ></div>

      {/* 🟦 Blue Diagonal Stripe */}
      <div
        className="absolute top-1/2 left-0 w-32 h-6 bg-opacity-70 
        rotate-[-45deg] z-0 shadow-lg"
        style={{ backgroundColor: SOFT_GOLD }}
      ></div>

      {/* 🏅 HEADING */}
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-5xl font-extrabold font-sans mb-3 drop-shadow-md">
          <span style={{ color: PRIMARY_BLUE }}>THE</span> PERFORMANCE COLLECTION
        </h2>
        <p
          className="max-w-4xl mx-auto text-gray-700 text-sm md:text-xl font-inter
         leading-relaxed mb-5"
        >
          Explore Bulk Bridge’s institutional and corporate sportswear range — engineered
for teams, training programs, events, and high-activity work environments.
        </p>
      </div>

      {/* 🧥 ZIG-ZAG SHOWCASE */}
      <div className="relative z-10 mt-10 space-y-10">
        {collections.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-16 max-w-7xl mx-auto px-6`}
            data-aos="fade-up"
            data-aos-delay={item.delay}
          >
            {/* 📸 IMAGE CARD */}
            <div className="relative w-full md:w-5/12 lg:w-4/12 group">
              {/* Blue Corner Accent */}
              <div
                className="absolute top-[-10px] right-[-10px] w-12 h-12 rounded-tl-xl rounded-br-xl"
                style={{ backgroundColor: PRIMARY_BLUE }}
              ></div>

              <img
                src={item.img}
                alt={item.title}
                className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover 
                border-4 border-white bg-[#c9a759] transform group-hover:-translate-y-1 
                group-hover:shadow-3xl transition-all duration-500 z-10 drop-shadow-lg"
              />

              {/* Gold Behind Accent */}
              <div
                className="absolute inset-0 rounded-3xl opacity-50 transform translate-x-3 translate-y-3 
                 group-hover:translate-x-5 group-hover:translate-y-5 transition-all duration-500"
                style={{ backgroundColor: SOFT_GOLD }}
              ></div>
            </div>

            {/* 📝 TEXT SECTION */}
            <div className="md:w-7/12 lg:w-8/12 text-center md:text-left">
              <span className="text-sm font-semibold uppercase tracking-widest
               text-gray-500 mb-2 block">
                Collection {item.id}
              </span>

              <h3
                className="text-2xl md:text-4xl font-extrabold mb-4 font-poppins leading-tight
                bg-gradient-to-r from-[#0943be] to-[#bd9029] bg-clip-text text-transparent"

              >
                {item.title}
              </h3>

              <p className="text-gray-700 font-inter text-lg leading-relaxed mb-8">
                {item.desc}
              </p>

              <button
                onClick={() => setIsPopupOpen(true)}
                className="px-8 py-3 rounded-full font-bold text-white shadow-lg bg-[#2563EB]
                transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                style={{

                  boxShadow: `0 8px 15px 0 ${PRIMARY_BLUE}40`,
                }}
              >
                Request Bulk Quote →

              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✨ Bottom Tagline */}
      <div className="relative mt-28 text-center max-w-6xl mx-auto">
        <div className="h-0.5 w-full my-8 bg-gray-200">
          <p
            className="inline-block px-8 py-1 transform -translate-y-1/2 text-lg 
            font-medium italic text-white rounded-full shadow-lg bg-black"
            style={{

              boxShadow: `0 0 10px ${PRIMARY_BLUE}80`,
            }}
          >
            Built for Teams. Trusted by Institutions.

          </p>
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

export default SportsCollection;
