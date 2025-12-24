import React from "react";
import EnquirySection from "../../components/EnquirySection";
import { MapPin, Phone, Mail } from "lucide-react";
import FAQ from "./Faq";

const ContactUs = () => {
  return (
    <div className="pt-20 font-inter">
      {/* ================= HERO ================= */}
      <div className="bg-[#033296] text-white py-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold font-poppins mb-6">
          Contact Us
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Looking for bulk sourcing or a custom quote?  
          Our team is here to assist corporates and institutions.
        </p>
      </div>

      {/* ================= CONTACT CARDS ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Address */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100
           flex flex-col items-center text-center hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold font-poppins mb-3">
              Corporate Office
            </h3>
            <p className="text-gray-600 leading-relaxed">
              NO.34J, Kamaraj Nagar,<br />
              Kalapatty Road, Sitra,<br />
              Coimbatore – 641014
            </p>
          </div>

          {/* Phone */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100
           flex flex-col items-center text-center hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold font-poppins mb-3">
              Call Us
            </h3>
            <p className="text-gray-600">
              <a
                href="tel:+919585299988"
                className="hover:text-blue-600 transition-colors"
              >
                +91 95852 99988
              </a>
              <br />
              <span className="text-sm text-gray-500">
                Mon – Sat | 9:00 AM – 6:00 PM
              </span>
            </p>
          </div>

          {/* Email */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100
           flex flex-col items-center text-center hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-2xl font-bold font-poppins mb-3">
              Email Us
            </h3>
            <p className="text-gray-600">
              <a
                href="mailto:info@bulkbridge.co.in"
                className="hover:text-blue-600 transition-colors"
              >
                info@bulkbridge.co.in
              </a>
            </p>
          </div>

        </div>
      </div>

      {/* ================= ENQUIRY FORM ================= */}
      <EnquirySection
        title="Send Us a Message"
        subtitle="Share your requirements and our team will respond within 24 hours."
        id="contact-form"
      />

      {/* ================= FAQ ================= */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQ />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
