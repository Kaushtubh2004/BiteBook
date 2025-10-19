import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col items-center text-center">
        
        {/* Brand Name */}
        <div className="text-xl font-bold text-white mb-4 flex"><img src="../l.png" className="w-8 mx-2 rounded-full" />BiteBook</div>

       

        {/* Social Links */}
        <div className="flex space-x-4 mb-6">
          <a href="#" className="border border-gray-500 p-2 rounded-full hover:bg-gray-700 transition">
            <FaTwitter size={16} />
          </a>
          <a href="#" className="border border-gray-500 p-2 rounded-full hover:bg-gray-700 transition">
            <FaFacebookF size={16} />
          </a>
          <a href="#" className="border border-gray-500 p-2 rounded-full hover:bg-gray-700 transition">
            <FaInstagram size={16} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © 2025 All rights reserved | Made with ❤️ by BiteBook
        </p>
      </div>
    </footer>
  );
}



