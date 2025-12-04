"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <div className="w-full bg-[#E7E7E7] py-6">
      <div className="max-w-[1280px] mx-auto px-4">
     
        <div className="w-full h-[70px] bg-white rounded-xl shadow-sm flex items-center px-6 justify-between">

  
          <div className="flex items-center gap-10">
 
            <img
              src="/logo.png"
              alt="Nexus India"
              className="h-[42px] w-auto object-contain"
              style={{
                imageRendering: 'pixelated',
                imageRendering: '-webkit-optimize-contrast',
                imageRendering: 'crisp-edges'
              }}
            />

            <div className="flex items-center gap-8 text-[15px] text-[#2E2E2E]">
              <Link href="#about" className="hover:text-black cursor-pointer">About us</Link>
              <Link href="#services" className="hover:text-black cursor-pointer">Services</Link>
              <Link href="/business" className="hover:text-black cursor-pointer">Women Empowerment</Link>
              <Link href="#animals" className="hover:text-black cursor-pointer">Animal Welfare</Link>
              <Link href="#startups" className="hover:text-black cursor-pointer">Startups</Link>
              <Link href="#contact" className="hover:text-black cursor-pointer">Contact Us</Link>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4B5563"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cursor-pointer"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.65" y1="16.65" x2="21" y2="21" />
            </svg>

            <button className="bg-[#E86528] text-white text-[14px] px-5 py-2 rounded-md">
              Sign-In / Sign-Up
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isSearchOpen
              ? "max-h-20 opacity-100 mt-4"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4B5563"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="16.65" y1="16.65" x2="21" y2="21" />
              </svg>
              <input
                type="text"
                placeholder="Search for services, professionals, or schemes..."
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
              />
              <button className="bg-[#E86528] text-white px-4 py-2 rounded-md text-sm hover:bg-[#d55a22] transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
