import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ArrowDown } from "lucide-react";
import EnquiryPopup from "../../forms/EnquiryPopup";

import uni1 from "/src/assets/Uni1.jpg";
import uni2 from "/src/assets/boysport.png";
import uni3 from "/src/assets/senior.png";

const DesktopDots = ({ currentSlide, slideCount, goToSlide }) => (
  <div className="absolute top-1/2 right-6 -translate-y-1/2 hidden md:flex flex-col gap-3 z-30">
    {Array.from({ length: slideCount }).map((_, i) => (
      <button
        key={i}
        onClick={() => goToSlide(i)}
        className={
          currentSlide === i
            ? "w-4 h-4 rounded-full bg-[#2563eb] border-[#2563eb] shadow-md"
            : "w-4 h-4 rounded-full border border-gray-500 bg-white/40"
        }
      />
    ))}
  </div>
);

const MobileDots = ({ currentSlide, slideCount, goToSlide }) => (
  <div className="absolute bottom-4 right-4 flex md:hidden gap-3 z-30">
    {Array.from({ length: slideCount }).map((_, i) => (
      <button
        key={i}
        onClick={() => goToSlide(i)}
        className={
          currentSlide === i
            ? "w-3 h-3 rounded-full bg-[#2563eb] border-[#2563eb]"
            : "w-3 h-3 rounded-full border border-gray-500 bg-white/40"
        }
      />
    ))}
  </div>
);

const Hero = () => {
  const [openForm, setOpenForm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const slides = [
    {
      image: uni2,
      title: "Streamline Your Corporate Procurement",
      subtitle:
        "Effortless bulk sourcing for Uniforms, Workwear, and Corporate Gifting. We handle the complexity so you can focus on business.",
    },
    {
      image: uni1,
      title: "End-to-End Supply Chain Management",
      subtitle:
        "From manufacturer negotiation to final delivery — Bulk Bridge ensures quality, compliance, and cost-efficiency for every order.",
    },
    {
      image: uni3,
      title: "Preferred Partner for Institutions",
      subtitle:
        "Trusted by HR Departments and Procurement Officers for reliable quality, timely delivery, and transparent bulk pricing.",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    fade: true,
    speed: 1100,
    autoplay: true,
    autoplaySpeed: 4200,
    arrows: false,
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  return (
    <section className="relative w-full h-[520px] md:h-[650px] overflow-hidden">
      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, i) => (
          <div key={i}>
            <div
              className="w-full h-[520px] md:h-[650px] bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "contain",
                backgroundPosition: "right center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#fff",
              }}
            />
          </div>
        ))}
      </Slider>

      <div className="absolute inset-0 z-20 flex items-start md:items-center pt-10 md:pt-0 bg-gradient-to-r from-black/65 via-black/40 to-transparent">
        <div className="px-6 md:px-14 max-w-3xl text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-3">
            {slides[currentSlide].title}
          </h1>
          <p className="text-sm sm:text-base md:text-2xl text-gray-200 leading-relaxed mb-6">
            {slides[currentSlide].subtitle}
          </p>
          <button
            className="bg-[#c9a759] hover:bg-[#2563EB] text-white px-7 py-3 font-semibold rounded-full shadow-lg transition"
            onClick={() => setOpenForm(true)}
          >
            Get Bulk Quote
          </button>
        </div>
      </div>

      <DesktopDots currentSlide={currentSlide} slideCount={slides.length} goToSlide={(i) => sliderRef.current.slickGoTo(i)} />
      <MobileDots currentSlide={currentSlide} slideCount={slides.length} goToSlide={(i) => sliderRef.current.slickGoTo(i)} />

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
        <ArrowDown className="w-6 h-6 text-white opacity-80 animate-bounce" />
      </div>


      <EnquiryPopup open={openForm} onOpenChange={setOpenForm} />
    </section>
  );
};

export default Hero;
