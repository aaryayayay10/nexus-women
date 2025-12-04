"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/background.jpg')] bg-cover bg-center" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          {/* Main Heading */}
          <div className="mb-6">
            <h1 className="text-[60px] leading-[91%] text-center text-white">
              <span className="lavishly-yours-regular">W</span>
              <span className="font-[Playfair Display] font-semibold">omen</span>
              <br />
              <span className="font-[Playfair Display] font-semibold">Empowerment</span>
            </h1>
          </div>

          <p className="mb-8 text-sm text-gray-200 sm:text-base">
            Every business deserves a chance to shine—without breaking the bank.
            <br />
            <span className="mt-2 block">
              Let <span className="font-semibold text-white">Nexus India</span> help you build your future online.
            </span>
          </p>

          <div className="flex flex-col gap-4 sm:flex-row items-center justify-center">
            <Link
              href="#women-businesses"
              className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3 font-semibold text-white transition hover:shadow-lg hover:shadow-orange-500/50 hover:scale-105"
            >
              Women-led Businesses
            </Link>
            <Link
              href="#women-providers"
              className="flex items-center gap-2 px-6 py-3 font-semibold text-white transition hover:text-orange-400"
            >
              Women Service Providers
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-400">Scroll to explore</span>
              <svg
                className="h-6 w-6 text-gray-400"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
