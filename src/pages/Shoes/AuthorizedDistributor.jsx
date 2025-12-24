import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import shoe from "/src/assets/red-shoe.png";
import EnquiryPopup from "../../forms/EnquiryPopup";

/* 🔥 CUSTOM BOUNCE ANIMATION */
const customAnimation = `
@keyframes smoothBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-18px); }
}

.smooth-bounce {
  animation: smoothBounce 5s ease-in-out infinite;
}
`;

if (typeof document !== "undefined") {
  const styleTag = document.createElement("style");
  styleTag.innerHTML = customAnimation;
  document.head.appendChild(styleTag);
}

const AuthorizedDistributor = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="relative overflow-hidden py-12 px-4 sm:px-6 md:px-12 lg:px-16"
      style={{
        background:
          "linear-gradient(135deg, #f1f5ff 0%, #ffffff 40%, #f5ead3 100%)",
      }}
    >
      {/* Blue Glow */}
      <div className="absolute -top-10 -left-16 w-80 h-80 bg-[#2563eb]/15 blur-3xl rounded-full"></div>

      {/* Gold Glow */}
      <div className="absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-[#c9a759]/20 blur-3xl rounded-full"></div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">

        {/* LEFT CONTENT */}
        <div
          className="w-full md:w-1/2 text-center md:text-left"
          data-aos="fade-right"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight font-poppins">
            <span
              className="bg-gradient-to-r from-[#2563eb] to-[#c9a759] 
              bg-clip-text text-transparent"
            >
              Authorized <br className="hidden md:block" /> Distributors
            </span>
          </h2>

          {/* ✅ UPDATED ONE-LINE CONTENT */}
          <p className="text-gray-700 mt-4 text-sm sm:text-base md:text-lg 
          leading-relaxed font-inter max-w-2xl mx-auto md:mx-0">
            As authorized distributors, we supply institutional footwear designed for bulk requirements.
Our shoes are engineered for durability, comfort, and consistent performance in daily use.
Bulk Bridge connects manufacturers directly with corporates and institutions at scale.
Ensuring reliable quality, transparent sourcing, and on-time bulk delivery.

          </p>

          <button
            onClick={() => setIsPopupOpen(true)}
            className="mt-8 bg-black text-white text-base md:text-lg font-semibold
            px-8 py-3 rounded-full shadow-xl hover:bg-[#1d4ed8] 
            transition-all duration-300 transform hover:scale-105"
          >
            Get Bulk Quote
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className="w-full md:w-1/2 relative flex justify-center items-center
          mt-10 md:mt-0"
          data-aos="fade-left"
        >
          {/* Diagonal Shadow */}
          <div
            className="absolute inset-0 -z-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(13deg, rgba(0,0,0,0.15), rgba(0,0,0,0.03))",
              filter: "blur(38px)",
              transform: "rotate(-8deg) scale(1.15)",
              borderRadius: "50px",
            }}
          ></div>

          <img
            src={shoe}
            alt="Institutional Shoe"
            className="relative z-10 w-[80%] md:w-[90%] object-contain 
            drop-shadow-2xl mix-blend-multiply smooth-bounce"
          />
        </div>
      </div>

      <EnquiryPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        defaultCategory="Institutional Shoes"
      />
    </section>
  );
};

export default AuthorizedDistributor;
