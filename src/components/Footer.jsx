import React from 'react';
import { Link } from "react-router-dom";
import { IoLogoInstagram } from "react-icons/io";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { FiLinkedin } from "react-icons/fi";
import { GoArrowRight } from "react-icons/go";

const Footer = () => {
  return (
    <div className="px-10 md:px-10 lg:px-25 py-15 bg-[#f8fafc] text-gray-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

        {/* 1st Column */}
        <div className="flex flex-col items-center md:items-start md:text-start lg:items-start lg:text-start text-center gap-3 mb-10 md:mb-10 lg:mb-0">
          <Link to="/" className="flex items-center gap-2">
            <img src="/favicon.svg" alt="Logo" className="w-8" />
            <h1 className="text-3xl font-bold text-black">QuickStay</h1>
          </Link>
          <p className="max-w-[300px] md:max-w-[250px] text-md">
            Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.
          </p>
          <div className="flex gap-3 text-2xl">
            <IoLogoInstagram className="cursor-pointer hover:text-gray-700 transition-colors" />
            <LuFacebook className="cursor-pointer hover:text-gray-700 transition-colors" />
            <FaXTwitter className="cursor-pointer hover:text-gray-700 transition-colors" />
            <FiLinkedin className="cursor-pointer hover:text-gray-700 transition-colors" />
          </div>
        </div>

        <div className='grid grid-cols-2'>
          {/* 2nd Column */}
        <div className="">
          <div className="flex flex-col gap-2">
            <h3 className="font-playfair text-gray-700 text-xl mb-2">COMPANY</h3>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">About</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Careers</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Press</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Blog</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Partners</p>
          </div>
        </div>

        {/* 3rd Column */}
        <div className="">
          <div className="flex flex-col gap-2">
            <h3 className="font-playfair text-gray-700 text-xl mb-2">SUPPORT</h3>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Help Center</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Safety Information</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Cancellation Options</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Contact Us</p>
            <p className="cursor-pointer hover:text-gray-700 transition-colors">Accessibility</p>
          </div>
        </div>

        </div>

        {/* 4th Column */}
        <div className="mt-10 md:mt-0 lg:mt-0">
          <div className="flex flex-col gap-2">
            <h3 className="font-playfair text-gray-700 text-xl mb-2">STAY UPDATED</h3>
            <p className="text-sm">Subscribe to our newsletter for travel inspiration and special offers.</p>
            <div className='flex justify-start items-center'>
              <input
              type="email"
              placeholder="Enter your email"
              className="h-10 p-2 border border-gray-300 rounded-l-lg w-[250px] focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
            <div className='w-9 h-10 bg-black rounded-r-sm flex justify-center items-center cursor-pointer'><GoArrowRight className='text-2xl text-white'/></div>
            </div>
          </div>
        </div>

      </div>

      <hr className="mb-5 border-gray-300" />

      <div className="flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2025 QuickStay. All rights reserved.</p>
        <div className="flex gap-5 mt-2 md:mt-0">
          <p className="cursor-pointer hover:text-gray-700 transition-colors">Privacy</p>
          <p className="cursor-pointer hover:text-gray-700 transition-colors">Terms</p>
          <p className="cursor-pointer hover:text-gray-700 transition-colors">Sitemap</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;