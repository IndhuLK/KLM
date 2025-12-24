import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "/src/assets/logo1.jpeg";
import { Link, useLocation } from "react-router-dom";
import { Mail, Phone, ChevronRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Uniforms", path: "/uniforms" },
    { name: "Socks & Accessories", path: "/socks-and-accessories" },
    { name: "Jackets & Coats", path: "/jacket-coats" },
    { name: "Fabric", path: "/fabric" },
    { name: "Sports Wear", path: "/sports-wear" },
    { name: "Institutional Shoes", path: "/institutional-shoes" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const isActive = (path) => location.pathname === path;

  const openEmail = () => {
    window.location.href = "mailto:info@bulkbridge.co.in";
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+919585299988";
  };

  return (
    <header className="font-inter w-full bg-white shadow-md relative z-50">
     {/* ================= DESKTOP TOP HEADER ================= */}
<div className="hidden md:grid grid-cols-3 items-center px-6 lg:px-12 py-3 border-b border-gray-100 bg-white">

  {/* LEFT: Email */}
  <div className="flex items-center justify-start">
    <div
      onClick={openEmail}
      className="flex items-center gap-2 px-4 py-1.5 bg-slate-50 rounded-full border border-slate-200 cursor-pointer hover:bg-slate-100 transition"
    >
      <div className="bg-blue-600 p-1.5 rounded-full text-white">
        <Mail size={14} />
      </div>
      <span className="text-sm font-semibold text-slate-700 hover:text-blue-700">
        info@bulkbridge.co.in
      </span>
    </div>
  </div>

  {/* CENTER: Logo */}
  <div className="flex justify-center">
    <Link to="/" className="shrink-0">
      <img
        src={logo}
        alt="Bulk Bridge"
        className="h-14 w-auto object-contain"
      />
    </Link>
  </div>

  {/* RIGHT: Phone + Social Icons */}
  <div className="flex items-center justify-end gap-6">

    {/* Phone */}
    <div
      onClick={handlePhoneClick}
      className="flex items-center gap-3 cursor-pointer group"
    >
      <div className="flex flex-col items-end">
        <span className="text-xs font-medium text-slate-500 uppercase">
          Support 24/7
        </span>
        <span className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
          +91 95852 99988
        </span>
      </div>
      <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
        <Phone size={20} />
      </div>
    </div>

    {/* Divider */}
    <div className="h-8 w-[1px] bg-slate-200"></div>

    {/* Social Icons */}
    <div className="flex items-center gap-3">
      <a href="#" className="text-slate-400 hover:text-blue-600">
        <FaFacebook size={22} />
      </a>
      <a
        href="https://www.instagram.com/bulkbridge9/"
        target="_blank"
        className="text-slate-400 hover:text-pink-600"
      >
        <FaInstagram size={22} />
      </a>
      <a href="#" className="text-slate-400 hover:text-blue-700">
        <FaLinkedin size={22} />
      </a>
    </div>

  </div>
</div>


      {/* ================= PRIMARY NAVIGATION ================= */}
      <div className="bg-[#0f172a] text-white">
        <div className="px-6 lg:px-12">
          <div className="flex items-center justify-between h-14">

            {/* Mobile Menu Button - Shown only on small screens */}
            <div className="md:hidden flex items-center justify-between w-full">
              <Link to="/">
                <img src={logo} alt="Bulk Bridge" className="h-10 w-auto bg-white rounded px-1" />
              </Link>
              <button onClick={() => setMenuOpen(!menuOpen)} className="text-white hover:text-blue-400 focus:outline-none">
                {menuOpen ? <HiX size={30} /> : <HiMenu size={30} />}
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-1 w-full justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-4 text-sm font-medium tracking-wide transition-all border-b-2 
                    ${isActive(link.path)
                      ? "text-blue-400 border-blue-400 bg-slate-800/50"
                      : "text-slate-300 border-transparent hover:text-white hover:bg-slate-800 hover:border-slate-600"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU OVERLAY ================= */}
      <div
        className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMenuOpen(false)}></div>

        <div className="relative bg-white h-full w-[80%] max-w-sm shadow-2xl flex flex-col">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-slate-50">
            <img src={logo} alt="Bulk Bridge" className="h-10 w-auto" />
            <button onClick={() => setMenuOpen(false)} className="text-slate-500 hover:text-red-500">
              <HiX size={26} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4">
            <nav className="flex flex-col px-4 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors
                    ${isActive(link.path)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                >
                  {link.name}
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="p-5 border-t border-gray-100 bg-slate-50">
            <div className="flex flex-col gap-4">
              <div onClick={openEmail} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <div className="bg-white p-2 rounded-full shadow-sm text-blue-600"><Mail size={16} /></div>
                info@bulkbridge.co.in
              </div>
              <div onClick={handlePhoneClick} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <div className="bg-white p-2 rounded-full shadow-sm text-green-600"><Phone size={16} /></div>
                +91 95852 99988
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className="text-blue-600 bg-white p-2 rounded-full shadow-sm">
                  <FaFacebook size={20} />
                </a>
                <a href="https://www.instagram.com/bulkbridge9/" target="_blank" className="text-pink-600 bg-white p-2 rounded-full shadow-sm">
                  <FaInstagram size={20} />
                </a>
                <a href="#" className="text-blue-700 bg-white p-2 rounded-full shadow-sm">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
