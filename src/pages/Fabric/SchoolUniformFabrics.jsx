import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ShieldCheck, Leaf, Factory } from "lucide-react";
import fabricImg from "/src/assets/fabric.png";
import EnquiryPopup from "../../forms/EnquiryPopup";

// NEW BLUE & NEUTRAL COLORS
const PRIMARY_BLUE = "#2563eb";
const ACCENT_BLACK = "#000000";
const TEXT_GRAY = "#444444";
const BUTTON_TEXT = "#FFFFFF";

const SchoolUniformFabrics = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "cubic-bezier(0.65, 0.05, 0.36, 1)",
    });
  }, []);

  return (
    <section
      className="py-20 px-6 md:px-16 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT IMAGE BLOCK */}
        <div
          className="relative w-full md:w-5/12 flex items-center justify-center h-[550px]"
          data-aos="fade-right"
        >
          {/* Soft blue glow */}
          <div
            className="absolute w-80 h-80 rounded-full opacity-30 blur-3xl"
            style={{
              background: "radial-gradient(circle, #2563eb30 0%, #dbeafe 100%)",
              top: "15%",
              left: "5%"
            }}
          ></div>

          {/* Main Image */}
          <div className="relative  rounded-3xl overflow-hidden
           shadow-2xl bg-white z-10">
            <img
              src={fabricImg}
              alt="Premium Fabrics"
              className="w-full lg:h-[450px]  object-cover"
            />

            {/* Label Tag */}
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 text-white text-xs rounded-full shadow">
              Premium Fabrics
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="w-full md:w-7/12 text-left"
          data-aos="fade-left"
          data-aos-delay="400"
        >
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight font-poppins"
            style={{ color: ACCENT_BLACK }}
          >
            Sourcing <span className="bg-clip-text text-transparent bg-gradient-to-r 
            from-[#2563eb] to-[#c9a759]">Premium</span> Fabrics for Corporate Uniforms & Workwear

          </h2>

          <div className="space-y-6 text-lg" style={{ color: TEXT_GRAY }}>

            {/* Feature 1 */}
            <div className="flex items-start gap-4 font-inter text-sm md:text-lg">
              <Leaf className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: PRIMARY_BLUE }} />
              <p>
                Uniform and workwear fabrics must balance appearance, durability, and
all-day comfort. Bulk Bridge sources premium woven fabrics engineered
for daily corporate use, industrial environments, and long wear cycles.

              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4 font-inter text-sm md:text-lg">
              <ShieldCheck className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: PRIMARY_BLUE }} />
              <p>
                Every fabric batch meets international safety and quality standards.
Our sourcing includes OEKO-TEX® certified textiles that are breathable,
skin-safe, and suitable for extended working hours.

              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4 font-inter text-sm md:text-lg">
              <Factory className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: PRIMARY_BLUE }} />
              <p>
                From precise color matching to functional fabric finishes, we offer
custom sourcing tailored to corporate branding, role-specific uniforms,
and industrial workwear requirements.

              </p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => setIsPopupOpen(true)}
            className="mt-10 font-bold py-4 px-6 bg-[#2563EB] rounded-full transition-all duration-300 transform 
                       shadow-xl text-sm md:text-base hover:scale-105"
            style={{
              color: BUTTON_TEXT,
              boxShadow: `0 8px 15px rgba(0, 0, 0, 0.3)`
            }}
            data-aos="zoom-in-up"
            data-aos-delay="600"
          >
            REQUEST FABRIC SAMPLES & BULK QUOTE

          </button>
        </div>
      </div>

      <EnquiryPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        defaultCategory="Fabric"
      />
    </section>
  );
};

export default SchoolUniformFabrics;
