import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "/Logo2.png";
import DevLogo from "/TechLogo.svg";
import ContactModal from "../Components/ContactUs"; 

const Footer = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    // ↓ Reduced py-12 → py-8 (less bottom space)
    <footer className="bg-black text-white px-4 sm:px-6 md:px-16 py-10 font-sans  ">
      {/* Mobile Logo */}
      <div className="md:hidden flex flex-col items-center justify-center text-center mb-6">
        <img
          src={Logo}
          alt="Luxivo Logo"
          className="h-24 sm:h-28 object-contain"
        />
      </div>

      {/* Top Grid */}
      <div className="border border-gray-700 rounded-lg p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:h-[300px] ">
        {/* Quick Links */}
        <div className="mt-4 md:ml-6">
          <h3 className="text-base md:text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-[#808080]">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li>
              <button
                onClick={() => setIsContactOpen(true)}
                className="hover:underline"
              >
                Contact Us
              </button>
            </li>
            <li><Link to="/product">Products</Link></li>
          </ul>
        </div>

        {/* Information */}
        <div className="mt-4">
          <h3 className="text-base md:text-lg font-semibold mb-3">Information</h3>
          <ul className="space-y-2 text-sm text-[#808080]">
            <li><Link to="/privacypolicy">Privacy & Policy</Link></li>
            <li><Link to="/Termsandcondition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="mt-4">
          <h3 className="text-base md:text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm text-[#808080]">
            <li><a href="tel:+918956895685">+91 8956895685</a></li>
            <li><a href="mailto:luxivo@gmail.com">luxivo@gmail.com</a></li>
            <li>Chikalthana, Sambhajinagar - 431001</li>
          </ul>
        </div>

        {/* Desktop Logo */}
        <div className="hidden md:flex flex-col items-center justify-center text-center mt-4">
          <img
            src={Logo}
            alt="Luxivo Logo"
            className="h-48 sm:h-28 md:h-96 object-contain md:-mt-20 mt-8"
          />
        </div>
      </div>

      {/* Big Title */}
      {/* ↓ Reduced bottom margin mb-6 sm:mb-10 → mb-4 sm:mb-6 */}
      <h1 className="text-[1.5rem] sm:text-[2.5rem] md:text-[6rem] text-transparent bg-gradient-to-r from-[#d1d1d1] to-[#5a5a5a] bg-clip-text text-center font-tanpearl leading-tight mb-4 sm:mb-6">
        LUXIVO CAMISETA
      </h1>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm text-gray-400 gap-4">
        <p>©2025 All Rights Reserved</p>
        <div className="flex items-center gap-1">
          <p>Developed By</p>
          <img
            src={DevLogo}
            alt="Dev Logo"
            className="h-6 sm:h-11 sm:w-8 md:w-24 ml-1 object-contain"
          />
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </footer>
  );
};

export default Footer;
