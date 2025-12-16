import React from "react";
import { useNavigate } from "react-router-dom";


const Footer = () => {
    const navigate = useNavigate();
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">SoftTech</h2>
          <p className="text-gray-400">
            Building innovative solutions to help businesses grow and succeed online.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a onClick={()=>{navigate('/about')}} className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a onClick={()=>{navigate('/services')}} className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a onClick={()=>{navigate('/products')}} className="hover:text-white transition">
                Products
              </a>
            </li>
            <li>
              <a onClick={()=>{navigate('/contact')}} className="hover:text-white transition">
                Contact
              </a>
            </li>
            <li>
              <a onClick={()=>{navigate('/career')}} className="hover:text-white transition">
                Career
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition text-2xl">
              <i class="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="hover:text-white transition text-2xl">
              <i class="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" className="hover:text-white transition text-2xl">
              <i class="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} SoftTech. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
