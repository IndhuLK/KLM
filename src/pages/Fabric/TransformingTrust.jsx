import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import EnquiryPopup from "../../forms/EnquiryPopup";
import QuoteRequestForm from "../../forms/QuoteRequestForm";

const TransformingTrust = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
 const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="py-12 px-6 md:px-20"
      style={{
        background: "linear-gradient(to top, #c9a75933, #ffffff, #2563eb22)",
      }}
    >
      {/* Blue Header */}
      <div
        className="text-white py-4 px-8 md:px-16 text-center"
        style={{ backgroundColor: "#2563eb" }}
        data-aos="fade-down"
      >
        <h2 className="text-2xl md:text-5xl font-semibold font-poppins">
          Transforming Bulk Procurement
        </h2>
      </div>

      {/* White Section */}
      <div
        className="md:py-3 py-2 px-8 md:px-16 text-center"
        data-aos="fade-up"
      >
        {/* Subheading */}
        <h3 className="text-2xl md:text-5xl font-bold text-black mb-6 font-poppins">
          Into reliable apparel supply for {" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r
           from-[#2563eb] to-[#c9a759]">
            corporates & institutions
          </span>
        </h3>

        {/* Bullet Points */}
        <ul className="list-disc list-outside text-gray-800 text-base md:text-lg
leading-relaxed space-y-4 pl-6 text-justify font-inter">
  <li>
    Bulk Bridge is a B2B bulk sourcing platform that connects verified
    manufacturers with corporates and institutions for large-volume
    apparel procurement.
  </li>

  <li>
    We specialize in uniforms, workwear, and corporate apparel — ensuring
    consistent quality, standardized production, and competitive bulk
    pricing across every order.
  </li>

  <li>
    Acting as a strategic intermediary, Bulk Bridge manages sourcing,
    manufacturer coordination, negotiation, and supply — offering a
    single point of contact for institutional apparel requirements.
  </li>

  <li>
    Our RFQ-driven model enables organizations to specify quantities,
    sizes, colors, and branding needs while we align production and
    delivery accordingly.
  </li>
</ul>


        {/* Contact Button */}
        <div
          className="flex justify-center mt-10"
          data-aos="zoom-in-up"
          data-aos-delay="300"
        >
          <button
            onClick={() => setIsPopupOpen(true)}
            className="text-white font-semibold cursor-pointer py-2 px-10 bg-[#2563EB]
            rounded-full transition-all duration-300 shadow-md font-poppins hover:bg-[#1d4ed8]"
          >
            Get a Bulk Pricing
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

export default TransformingTrust;
