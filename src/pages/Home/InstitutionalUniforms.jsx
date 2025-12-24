// InstitutionalUniforms.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  Briefcase,
  HardHat,
  GraduationCap,
  Gift,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronLeftIcon,
} from "lucide-react";
import EnquiryPopup from "../../forms/EnquiryPopup";

/* ------------------------------------------
   BLOB TIMELINE DATA
------------------------------------------- */
const STEPS = [
  "Understanding Your Vision",
  "Discovery & Specification",
  "Design Development",
  "Design Of Prototype",
  "Refinement & Enhancement",
  "Prototype Finalisation",
  "Production & Delivery",
];

/* ------------------------------------------
   BLOB TIMELINE COMPONENT
------------------------------------------- */
const BlobTimeline = React.memo(() => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % STEPS.length),
      2000
    );
    return () => clearInterval(id);
  }, []);

  const isLeft = (i) => i % 2 === 0;

  return (
    <div className="w-full flex justify-center py-10 px-4" data-aos="fade-up">
      <div
        className="
          relative text-white flex items-center justify-center
          w-[360px] min-h-[540px] p-12
          shadow-2xl
        "
        style={{
          background:
            "linear-gradient(135deg, #0A4D9B 0%, #165DC0 60%, #F2C55B 100%)",
          borderRadius: "1% 61% 10% 61% / 10% 45% 10% 45%",
          filter: "drop-shadow(20px 15px 0px #ccbfb7)",
        }}
      >
        {/* Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-14 bottom-14 w-1 bg-white/40" />

        {/* Steps */}
        <div className="relative z-10 w-full">
          <div className="flex flex-col justify-between h-full">
            {STEPS.map((label, idx) => {
              const activeDot = idx === active;
              return (
                <div
                  key={idx}
                  className="relative flex items-center min-h-[56px]"
                >
                  {/* LEFT LABEL */}
                  {isLeft(idx) ? (
                    <div
                      className="pr-4 w-1/2 text-right cursor-pointer"
                      onClick={() => setActive(idx)}
                    >
                      <p
                        className={`text-sm font-medium leading-tight ${
                          activeDot ? "text-[#F4C16C]" : "text-white/80"
                        }`}
                      >
                        {label.split(" ").map((w, i) => (
                          <span key={i} className="block">
                            {w}
                          </span>
                        ))}
                      </p>
                    </div>
                  ) : (
                    <div className="w-1/2" />
                  )}

                  {/* DOT */}
                  <div className="flex items-center justify-center w-14 h-14">
                    <span
                      onClick={() => setActive(idx)}
                      className={`transition-all rounded-full border-[3px] cursor-pointer ${
                        activeDot
                          ? "bg-[#F4C16C] border-[#F4C16C]"
                          : "border-white/70 bg-transparent"
                      }`}
                      style={{ width: 20, height: 20 }}
                    />
                  </div>

                  {/* RIGHT LABEL */}
                  {!isLeft(idx) ? (
                    <div
                      className="pl-4 w-1/2 cursor-pointer text-left"
                      onClick={() => setActive(idx)}
                    >
                      <p
                        className={`text-sm font-medium leading-tight ${
                          activeDot ? "text-[#F4C16C]" : "text-white/80"
                        }`}
                      >
                        {label.split(" ").map((w, i) => (
                          <span key={i} className="block">
                            {w}
                          </span>
                        ))}
                      </p>
                    </div>
                  ) : (
                    <div className="w-1/2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

/* ------------------------------------------
   LEFT SIDE TAB CONTENT
------------------------------------------- */
const TABS = [
  {
    id: 1,
    title: "Corporate Workwear",
    icon: Briefcase,
    content:
      "Professional attire representing your brand identity. From formal shirts and trousers to blazers and specialized staff uniforms for hospitality and services.",
  },
  {
    id: 2,
    title: "Industrial Safety",
    icon: HardHat,
    content:
      "High-durability workwear ensuring safety and compliance. Coveralls, high-visibility vests, safety shoes, and protective gear for manufacturing and construction units.",
  },
  {
  id: 3,
  title: "Institutional Uniforms",
  icon: GraduationCap,
  content:
    "Uniform apparel manufactured for institutions, organizations, and group requirements. Designed for durability, repeat ordering, and large-volume supply consistency.",
},
  {
    id: 4,
    title: "Corporate Gifting",
    icon: Gift,
    content:
      "Premium branded merchandise for employees and clients. Custom t-shirts, caps, bags, and accessories to boost brand engagement and loyalty.",
  },
];

/* ------------------------------------------
   MAIN COMPONENT (EXPORT)
------------------------------------------- */
const InstitutionalUniforms = () => {
  const [activeTab, setActiveTab] = useState(1);
  const tabsRef = useRef(null);
  const [openForm, setOpenForm] = useState(false);

  const scroll = (offset) =>
    tabsRef.current?.scrollBy({ left: offset, behavior: "smooth" });

  return (
    <div className="py-20 px-4 sm:px-8 flex items-center justify-center bg-white font-inter">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 p-4">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-[#2563eb] uppercase bg-blue-50 border border-blue-100 rounded-md">
            Industry Sectors
          </span>
          <h1
            className="text-3xl sm:text-5xl font-extrabold text-[#0f172a] font-poppins leading-tight"
            data-aos="fade-right"
          >
            Bulk Bridge –{" "}
            <span
              className="text-[#2563eb] bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb]
            to-[#c9a759] font-poppins"
            >
              Corporate & Industrial
            </span>{" "}
            Apparel
          </h1>

          <p
            className="text-lg text-slate-600 mt-4 leading-relaxed max-w-2xl"
            data-aos="fade-right"
          >
            Bulk Bridge enables organizations to procure uniforms, workwear, and corporate apparel in bulk. 
Products are manufactured for large-scale requirements with consistent specifications, 
quality control, and institutional use in mind.

          </p>

          {/* TABS */}
          <div className="relative mt-12">
            <button
              onClick={() => scroll(-150)}
              className="lg:hidden absolute -left-4 top-1/2 -translate-y-1/2 bg-white border border-slate-200 shadow-sm p-2 rounded-full z-10"
            >
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            </button>

            <div
              ref={tabsRef}
              className="flex gap-1 border-b border-slate-200 pb-1 text-sm overflow-x-auto no-scrollbar"
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-2 py-3 font-bold text-sm tracking-wide transition-all border-b-2 whitespace-nowrap ${
                    activeTab === t.id
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {t.title}
                </button>
              ))}
            </div>

            <button
              onClick={() => scroll(150)}
              className="lg:hidden absolute -right-4 top-1/2 -translate-y-1/2 bg-white border border-slate-200 shadow-sm p-2 rounded-full z-10"
            >
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>

          {/* TAB CONTENT */}
          <div className="mt-8 bg-slate-50 p-8 rounded-2xl border border-slate-100 min-h-[200px]">
            {TABS.map(
              (t) =>
                activeTab === t.id && (
                  <div
                    key={t.id}
                    className="animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm mr-4 border border-slate-100">
                        <t.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h2 className="text-xl font-bold text-[#0f172a] font-poppins">
                        {t.title}
                      </h2>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-base">
                      {t.content}
                    </p>

                    <button className="mt-6 flex items-center gap-2 text-sm 
                    font-semibold text-blue-600 hover:text-blue-700 
                    cursor-pointer group"
                    onClick={() => setOpenForm(true)}>
                      Get a Quote for {t.title}{" "}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                )
            )}
          </div>
        </div>

        {/* RIGHT TIMELINE */}
        <div className="lg:col-span-1 flex items-start justify-center">
          <BlobTimeline />
        </div>
      </div>
       <EnquiryPopup open={openForm} onOpenChange={setOpenForm} />
    </div>
  );
};

export default InstitutionalUniforms;
