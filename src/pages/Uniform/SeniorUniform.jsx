import React, { useEffect, useState } from "react";
import EnquiryPopup from "../../forms/EnquiryPopup";
import AOS from "aos";
import "aos/dist/aos.css";
import { Shirt, Leaf, UserCheck, ArrowRight } from "lucide-react";
import seniorUniform from "/src/assets/senior.png";

const BLUE = "#2563eb";
const GOLD = "#c9a759";
const ORANGE = "#fca311";

const SeniorUniform = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="bg-blue-50 py-12 md:py-20 px-4 sm:px-6 md:px-16 relative overflow-hidden"
      data-aos="fade-up"
    >
      {/* Decorative Background Dots */}
      <div className="absolute top-8 left-8 w-32 h-32 md:w-48 md:h-48 opacity-20 bg-[radial-gradient(circle,#2563eb_1.2px,transparent_1.2px)] bg-[length:20px_20px]" />
      <div className="absolute bottom-10 right-10 w-48 h-48 md:w-64 md:h-64 opacity-20 bg-[radial-gradient(circle,#c9a759_1.2px,transparent_1.2px)] bg-[length:18px_18px]" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
        {/* LEFT CONTENT */}
        <div className="lg:w-1/2 relative space-y-8" data-aos="fade-right">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-black leading-tight font-poppins">
            Senior Uniform <br />
            <span
              className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb]
             to-[#c9a759] font-poppins"
            >
              – Institutional & Corporate Programs
            </span>
          </h2>

          <p className="text-gray-700 font-inter leading-relaxed text-lg sm:text-xl">
            Engineered for senior-level institutional and corporate programs, our senior
uniform range balances professional appearance with durability, consistency,
and long-term bulk supply reliability.

          </p>

          {/* Feature Cards */}
          <div className="space-y-6 mt-6">
            {/* Card 1 */}
            <div
              className="flex items-start gap-5 backdrop-blur-lg transition-all 
               duration-300 group"
              data-aos="fade-up"
            >
              <div className="p-3.5 bg-[#2563eb]/10 text-[#2563eb] rounded-2xl group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <Shirt size={24} />
              </div>
              <p className="font-medium text-gray-700 font-inter text-base sm:text-lg">
                <span className="text-[#2563eb] font-bold block mb-1">
                  Standardised Formal Shirts
                </span>
                Uniform-grade shirts produced in consistent shades, fabrics, and sizing —
suitable for large-volume institutional rollouts with optional logo branding.

              </p>
            </div>

            {/* Card 2 */}
            <div
              className="flex items-start gap-5 backdrop-blur-lg transition-all
                duration-300 group"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <div className="p-3.5 bg-[#c9a759]/15 text-[#c9a759] rounded-2xl group-hover:bg-[#c9a759] group-hover:text-white transition-colors">
                <Leaf size={24} />
              </div>
              <p className="font-medium text-gray-700 font-inter text-base sm:text-lg">
                <span className="text-[#c9a759] font-bold block mb-1">
                  Responsible Manufacturing Practices
                </span>
                Manufactured through compliant supply partners with controlled production
processes, quality checks, and responsible sourcing suitable for enterprise procurement.

              </p>
            </div>

            {/* Card 3 */}
            <div
              className="flex items-start gap-5 backdrop-blur-lg transition-all 
               duration-300 group"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="p-3.5 bg-[#2563eb]/10 text-[#2563eb] rounded-2xl group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <UserCheck size={24} />
              </div>
              <p className="font-medium text-gray-700 font-inter text-base sm:text-lg">
                <span className="text-[#2563eb] font-bold block mb-1">
                  Uniformity & Professional Identity

                </span>
                Designed to deliver a consistent, professional look across departments,
supporting institutional identity, discipline, and easy repeat ordering.

              </p>
            </div>
          </div>

          {/* Decorative Arrow */}
          <div className="mt-12 hidden lg:flex justify-end" data-aos="zoom-in">
            <p className="text-[#2563eb] text-7xl font-normal tracking-wider inline-block animate-smoothArrow opacity-50">
              ›››››
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className="lg:w-1/2 flex flex-col items-center justify-center relative"
          data-aos="fade-left"
        >
          <div className="relative w-full max-w-lg mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-200/30 to-amber-200/30 rounded-[3rem] transform rotate-3 scale-105 -z-10 blur-xl"></div>
            <img
              src={seniorUniform}
              alt="Senior Uniforms"
              className="w-full h-auto object-contain rounded-[2.5rem] shadow-2xl hover:scale-[1.02] transition-all duration-500"
            />
          </div>

          {/* Black Label */}
          <div className="relative mt-10 flex flex-col items-center gap-6 w-full" data-aos="fade-up">


            {/* Get Quote Button */}
            <button
              onClick={() => setIsPopupOpen(true)}
              className="w-full sm:w-auto px-10 py-4 bg-[#2563EB] text-white rounded-full font-bold text-lg shadow-xl hover:bg-[#b08d45] hover:shadow-amber-500/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
            >
              Senior Uniforms – Request Bulk Quote <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <EnquiryPopup open={isPopupOpen} onOpenChange={setIsPopupOpen} defaultCategory="Uniforms" />

      {/* Arrow Animation */}
      <style>
        {`
          @keyframes smoothArrowMove {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(15px); }
          }
          .animate-smoothArrow {
            animation: smoothArrowMove 1.5s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default SeniorUniform;
