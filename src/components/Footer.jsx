import React from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const phoneNumber = "919585299988";
  const emailId = "info@bulkbridge.co.in";

  const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const handleEmailClick = () => {
    window.location.href = `mailto:${emailId}`;
  };

  const handlePhoneClick = () => {
    if (isMobile()) {
      window.location.href = `tel:+${phoneNumber}`;
    } else {
      window.open(`https://web.whatsapp.com/send?phone=${phoneNumber}`, "_blank");
    }
  };

  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-8 font-inter border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-poppins text-white tracking-wide">
              Bulk Bridge
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your strategic partner for institutional sourcing. We bridge the gap between manufacturers and corporates, ensuring quality, consistency, and competitive pricing for bulk requirements.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/bulkbridge9/" target="_blank" className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-pink-600 transition-all">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-700 transition-all">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Products */}
          <div>
            <h4 className="text-lg font-bold font-poppins mb-6 text-slate-100">Core Products</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/uniforms" className="hover:text-blue-400 transition-colors">Corporate Uniforms</Link></li>
              <li><Link to="/institutional-shoes" className="hover:text-blue-400 transition-colors">Institutional Shoes</Link></li>
              <li><Link to="/jacket-coats" className="hover:text-blue-400 transition-colors">Jackets & Coats</Link></li>
              <li><Link to="/sports-wear" className="hover:text-blue-400 transition-colors">Sports & Active Wear</Link></li>
              <li><Link to="/socks-and-accessories" className="hover:text-blue-400 transition-colors">Socks & Accessories</Link></li>
              <li><Link to="/fabric" className="hover:text-blue-400 transition-colors">Premium Fabric</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-bold font-poppins mb-6 text-slate-100">Company</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/landing" className="hover:text-blue-400 transition-colors">Bulk Orders (Landing)</Link></li>
              <li><Link to="/contact-us" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ / Help</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-poppins mb-6 text-slate-100">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span>
                  NO.34J, Kamaraj Nagar, Kalapatty Road,<br />
                  Sitra, Coimbatore - 641014
                </span>
              </li>
              <li onClick={handlePhoneClick} className="flex items-center gap-3 cursor-pointer hover:text-blue-400 transition">
                <PhoneIcon className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+91 95852 99988</span>
              </li>
              <li onClick={handleEmailClick} className="flex items-center gap-3 cursor-pointer hover:text-blue-400 transition">
                <EnvelopeIcon className="w-5 h-5 text-blue-500 shrink-0" />
                <span>info@bulkbridge.co.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-inter">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-slate-300 font-semibold">Bulk Bridge</span>. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="https://teknospot.in/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">
              Designed by <span className="font-bold text-slate-400">Tekno Spot</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
