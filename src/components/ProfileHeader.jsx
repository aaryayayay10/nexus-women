"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProfileHeader({ profile }) {
  const fullName = profile?.name || "Priya Sharma";
  const parts = fullName.split(" ");
  const firstName = parts[0];
  const rest = parts.slice(1).join(" ");

  return (
    <section className="w-full bg-white">

      <div className="w-full bg-[#234956] h-[180px] relative">
        <div className="absolute top-4 right-6 flex gap-3">
          <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">Be</span>
          <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">In</span>
          <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">IG</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative -mt-28">
        <div className="rounded-md overflow-visible shadow-none">
          <div className="flex flex-col md:flex-row items-start gap-8">
 
           <motion.div
             className="w-[300px] h-[300px] rounded-xl overflow-hidden bg-white border shadow-md flex-shrink-0"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.5 }}
           >
  <Image
    src={profile?.image || "/priya_sharma.jpg"}
    alt={profile?.name || "Profile"}
    width={300}
    height={300}
    className="w-full h-full object-cover"
    priority
    unoptimized
  />
</motion.div>

            <motion.div
              className="flex-1"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-sm text-[#D9693E] font-semibold mb-2">
                {profile?.category || "Design"}
              </p>

              <h1 className="text-5xl font-extrabold tracking-tight leading-tight -mt-1">
                <span className="text-[#D9693E] mr-2">{firstName}</span>
                <span className="text-white">{rest}</span>
              </h1>

              <p className="text-lg text-white mt-0 font-['Inter']">
                {profile?.tagline || "Tagline goes here..."}
              </p>

              <div className="flex gap-3 mt-2 w-full justify-end">
                <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">Be</span>
                <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">In</span>
                <span className="px-3 py-1 bg-[#0b1112] text-white rounded text-sm">IG</span>
              </div>

              <div className="-mt-3 -ml-4 p-6 max-w-[900px]">
                <h2 className="text-xl font-semibold text-gray-800">
                  {profile?.subtitle || "Graphic Designer"}
                </h2>

                <p className="mt-2 text-gray-700 text-xs leading-relaxed">
                  {profile?.description ||
                    "A passionate, creative graphic designer based in Bengaluru, India, specializing in branding, social media visuals, and digital illustration. With 4 years of professional experience, Priya combines artistic flair with strategic thinking to help businesses and individuals communicate their stories visually."}
                </p>
                <h3 className="text-[16px] font-semibold text-[#D0440E] mt-4">
                  Certifications
                </h3>

                <ul className="mt-0 space-y-2 text-gray-700 text-xs">
                  {(profile?.certifications?.length > 0
                    ? profile.certifications
                    : [
                        "Diploma in Graphic Design | NID Ahmedabad",
                        "Adobe Certified Expert (Ps, Ai)"
                      ]
                  ).map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="inline-flex items-center justify-center w-4 h-4 bg-green-500 rounded-full text-white text-xs mt-1">✓</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
