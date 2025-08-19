import React from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";
import { DiGitBranch } from "react-icons/di";
import { footer } from "../assets";

const Footer = () => {
  return (
    <footer className="w-full py-6 bg-black text-white flex flex-col items-center px-4 sm:px-6 md:px-12 relative">
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent animate-fade-in">
            MAINAK GUHA <br />
            THAKURTA
          </h2>
        </div>
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <div className="text-base sm:text-lg font-bold mb-2">CONTACT</div>
          <div className="text-xs sm:text-sm font-medium">
            mainakguhathakurta2000@gmail.com
          </div>
          <div className="text-xs sm:text-sm font-medium">+91 6291064019</div>
          <div className="text-xs sm:text-sm font-medium">
            @mainakguhathakurta
          </div>
        </div>
        <div className="flex flex-row gap-4 md:gap-6 mt-4 md:mt-0">
          <a
            href="https://www.instagram.com/the_imperfectjourney/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors"
          >
            <FaInstagram size={20} className="sm:h-6 sm:w-6" />
          </a>
          <a
            href="https://github.com/Balmukund02"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors"
          >
            <DiGitBranch size={20} className="sm:h-6 sm:w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/balmukund-kumar02/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors"
          >
            <FaLinkedin size={20} className="sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
      <img
        src={footer}
        alt="Footer Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
      />
    </footer>
  );
};

export default Footer;
