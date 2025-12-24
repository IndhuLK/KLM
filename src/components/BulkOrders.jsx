import React from "react";
import { CheckCircle, Building2, Truck, BadgeCheck, ArrowRight, ShieldCheck, Factory, Users } from "lucide-react";
import EnquirySection from "../components/EnquirySection";

const BulkOrders = () => {
  return (
    <div className=" font-inter bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#0f172a] text-white py-24 px-4">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[60%] bg-indigo-600 blur-[120px] rounded-full"></div>
            <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[60%] bg-blue-600 blur-[120px] rounded-full"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-indigo-500/20 border border-indigo-400/30 rounded-full text-indigo-300">
            India's Leading Institutional Supplier
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Premium Bulk Solutions for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Corporates & Institutions
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10">
            Customised uniforms, footwear, and accessories crafted with precision. 
            Trusted by 500+ schools and enterprises across India.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="#bulk-enquiry"
              className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-all flex items-center gap-2"
            >
              Get Bulk Quote <ArrowRight size={18} />
            </a>
            <a
              href="tel:+91 9585299988"
              className="bg-white/10 backdrop-blur-md border border-white/20 px-10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              Talk to Expert
            </a>
          </div>
        </div>
      </section>

      {/* ================= WHO IT IS FOR ================= */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Who Can Place Bulk Orders?</h2>
            <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Schools & Colleges", icon: <Users className="w-8 h-8"/>, color: "bg-blue-500" },
            { title: "Corporate Offices", icon: <Building2 className="w-8 h-8"/>, color: "bg-indigo-500" },
            { title: "Factories & Industries", icon: <Factory className="w-8 h-8"/>, color: "bg-cyan-500" },
            { title: "Dealers & Distributors", icon: <ShieldCheck className="w-8 h-8"/>, color: "bg-violet-500" },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="font-bold text-xl text-slate-800 leading-snug">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Partner with Bulk Bridge?</h2>
                <p className="text-slate-400 text-lg mb-10">We bridge the gap between quality manufacturing and institutional requirements with seamless logistics.</p>
                
                <div className="grid sm:grid-cols-2 gap-8">
                    {[
                        { icon: <CheckCircle className="text-green-400" />, title: "Bulk Manufacturing", desc: "Large-scale production capacity." },
                        { icon: <BadgeCheck className="text-blue-400" />, title: "Custom Branding", desc: "Logos & custom designs." },
                        { icon: <Truck className="text-indigo-400" />, title: "PAN India Delivery", desc: "Reliable logistics network." },
                        { icon: <ShieldCheck className="text-purple-400" />, title: "Quality Control", desc: "Multi-level inspection." },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="mt-1">{item.icon}</div>
                            <div>
                                <h4 className="font-bold text-white">{item.title}</h4>
                                <p className="text-sm text-slate-400">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-8 rounded-3xl backdrop-blur-sm">
                <img 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
                    alt="Manufacturing" 
                    className="rounded-2xl shadow-2xl"
                />
            </div>
          </div>
        </div>
      </section>

      {/* ================= BULK ORDER PROCESS ================= */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-900">Our Streamlined Process</h2>

        <div className="grid md:grid-cols-4 gap-4 relative">
          {[
            { step: "01", title: "Submit Inquiry", desc: "Tell us your needs" },
            { step: "02", title: "Get Quotation", desc: "Best pricing in 24h" },
            { step: "03", title: "Production", desc: "Quality manufacturing" },
            { step: "04", title: "Swift Delivery", desc: "Doorstep delivery" },
          ].map((item, index) => (
            <div key={index} className="relative group p-8 bg-white border border-slate-100 rounded-3xl text-center shadow-sm hover:border-indigo-200 transition-all">
              <span className="text-5xl font-black text-slate-100 absolute top-4 right-6 group-hover:text-indigo-50 transition-colors">{item.step}</span>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ENQUIRY FORM ================= */}
      <section id="bulk-enquiry" className="pb-24">
        <div className="max-w-5xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100">
            <EnquirySection
            title="Request a Bulk Quote"
            subtitle="Our corporate sales team will contact you within 24 hours with a custom proposal."
            />
        </div>
      </section>

    </div>
  );
};

export default BulkOrders;