import React, { useState } from "react";
import { Handshake, FileCheck, Truck } from "lucide-react";
import EnquiryPopup from "../../forms/EnquiryPopup";

const ThinkingBig = () => {
  const [openForm, setOpenForm] = useState(false);

  return (
    <section
      className="relative py-16 bg-gradient-to-tr from-[#c9a75911] via-white 
    to-[#c9a75911] overflow-hidden "
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_40%,#2563eb_0%,transparent_40%),
      radial-gradient(circle_at_80%_70%,#c9a759_0%,transparent_40%)]"
      ></div>

      <div
        className="container mx-auto px-6 lg:px-20 relative z-10 flex flex-col 
      items-center justify-center text-center"
      >
        {/* Heading */}
        <div className="max-w-4xl space-y-4 mb-12">
          <h2 className="text-sm uppercase tracking-widest font-bold text-[#c9a759] mb-2">
            HOW WE WORK
          </h2>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-[#0f172a] font-poppins">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb]
             to-[#1e40af]">
              Strategic Hybrid Intelligence
            </span>
          </h1>

          <p className="text-slate-600 text-lg mt-6 font-inter max-w-2xl mx-auto">
            Bulk Bridge operates on a <strong>hybrid procurement model</strong>. 
While selective inventory is maintained for fast-moving requirements, 
most orders are fulfilled through direct manufacturer allocation. 
Bulk Bridge acts as the bridge between manufacturers and organizations 
for bulk apparel procurement.</p>

        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mb-12 w-full text-left">

          {/* Card 1: The Flow */}
          <div className="group relative bg-white border border-slate-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Handshake size={24} />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3 font-poppins">
              Simplified Transaction Flow
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-inter mb-4">
              Organizations avoid dealing with multiple manufacturers. 
Bulk Bridge enables a single procurement flow for bulk apparel orders:

            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm font-semibold text-slate-700 text-center">
              Manufacturer <span className="text-blue-500">➜</span> Bulk Bridge <span className="text-blue-500">➜</span> You
            </div>
            <p className="text-xs text-slate-500 mt-3 italic">
              *Manufacturers bill Bulk Bridge, and Bulk Bridge invoices the Customer.

            </p>
          </div>

          {/* Card 2: The Value */}
          <div className="group relative bg-white border border-slate-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <FileCheck size={24} />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3 font-poppins">
              Single Point of Responsibility
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-inter">
              Bulk Bridge manages the complete lifecycle of bulk apparel orders, 
ensuring consistency, accountability, and streamlined procurement:

            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Manufacturer Coordination</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Bulk Pricing Alignment</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Quality & Specification Alignment</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Production & Supply Management</li>
            </ul>
          </div>

        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setOpenForm(true)}
            className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-[#2563EB] cursor-pointer
           text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-900/10 transition-all hover:scale-105"
          >
            Get Bulk Quote

            <Truck size={18} />
          </button>
        </div>
      </div>

      <EnquiryPopup open={openForm} onOpenChange={setOpenForm} defaultCategory="General" />
    </section>
  );
};

export default ThinkingBig;
