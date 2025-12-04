"use client";

import Image from "next/image";
import {
  Instagram,
  Twitter,
  Linkedin,
  Dribbble,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-gray-300 py-10 px-8 md:px-20 font-[Poppins]">
      

      <div className="grid md:grid-cols-4 gap-10 border-b border-gray-700 pb-8">

        <div>
          <div className="flex items-center space-x-3 mb-4">
            <Image
              src="/logo.png"
              alt="Nexus India Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </div>

          <p className="font-[Roboto] text-[13px] leading-[120%] text-white opacity-70 max-w-xs">
            Nexus India is committed to transforming the growth journey of
            small and medium-sized enterprises (SMEs) nationwide.
          </p>
        </div>

        <div>
          <h3 className="text-white font-[Roboto] text-[13px] mb-4 uppercase">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Home</a></li>
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">About Us</a></li>
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Our Services</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-[Roboto] text-[13px] mb-4 uppercase">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Women Empowerment</a></li>
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Animal Welfare</a></li>
            <li><a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Startup Businesses</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-[Roboto] text-[13px] mb-4 uppercase">Contact Us</h3>
          <ul className="space-y-2">
            <li className="text-[13px] text-white opacity-70">+91 9022993526 | 7972905758</li>
            <li className="text-[13px] text-white opacity-70">info@nexusindiaonline.com</li>
            <li className="text-[13px] text-white opacity-70">info@reettechit.com</li>
          </ul>
        </div>

      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">

        <div className="flex space-x-6">
          <a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Terms of Service</a>
          <a href="#" className="text-[13px] text-white opacity-70 hover:text-orange-400 hover:opacity-100 transition">Privacy Policy</a>
        </div>

        <div className="flex space-x-5 text-gray-400">
          <a href="#" className="hover:text-orange-400 transition"><Instagram size={18} /></a>
          <a href="#" className="hover:text-orange-400 transition"><Twitter size={18} /></a>
          <a href="#" className="hover:text-orange-400 transition"><Dribbble size={18} /></a>
          <a href="#" className="hover:text-orange-400 transition"><Linkedin size={18} /></a>
        </div>

        
        <p className="text-[13px] text-white opacity-70 text-center md:text-right">
          ©2025 Nexus India. All rights reserved.
        </p>

      </div>

    </footer>
  );
}
