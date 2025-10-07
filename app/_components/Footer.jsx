import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MdLocationPin, MdEmail, MdPhone } from "react-icons/md";

function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">BuildSmart Co.</h3>
          <p className="text-sm leading-relaxed">
            We’re committed to constructing exceptional spaces with integrity,
            precision, and a focus on long-term value. Quality craftsmanship,
            trusted partnerships, and innovation — that’s who we are.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2">
            <li><a href="#about" className="hover:text-yellow-500">About Us</a></li>
            <li><a href="#services" className="hover:text-yellow-500">Our Services</a></li>
            <li><a href="#projects" className="hover:text-yellow-500">Projects</a></li>
            <li><a href="#contact" className="hover:text-yellow-500">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MdLocationPin className="text-yellow-500" /> Lagos, Nigeria
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="text-yellow-500" /> info@buildsmartco.com
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-yellow-500" /> +234 800 000 0000
            </li>
          </ul>

          <div className="flex gap-4 mt-5">
            <a href="#" className="bg-yellow-600 hover:bg-yellow-700 p-2 rounded-full text-white">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-yellow-600 hover:bg-yellow-700 p-2 rounded-full text-white">
              <FaInstagram />
            </a>
            <a href="#" className="bg-yellow-600 hover:bg-yellow-700 p-2 rounded-full text-white">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 text-center pt-6 text-sm text-gray-400">
        © {new Date().getFullYear()} BuildSmart Co. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
