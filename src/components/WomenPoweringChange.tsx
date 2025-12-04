"use client";

import { useState } from "react";
import Image from "next/image";

interface ChangeCard {
  id: number;
  title?: string;
  description?: string;
  bgGradient: string;
  imageUrl: string;
  showOverlay: boolean;
}

const cards: ChangeCard[] = [
  {
    id: 1,
    title: "Women Professionals",
    description:
      "Discover Expert Services by Women Entrepreneurs like CA, Consultants, Teachers etc",
    bgGradient: "from-black/50 to-black/70",
    imageUrl: "/woman-professionals.jpg",
    showOverlay: true,
  },
  {
    id: 2,
    title: "Women in Business",
    description:
      "Discover Unique Brands & Products Made by Women entrepreneurs",
    bgGradient: "from-black/50 to-black/70",
    imageUrl: "/business-woman.jpg",
    showOverlay: true,
  },
  {
    id: 3,
    bgGradient: "from-black/30 to-black/50",
    imageUrl: "/image-1.png",
    showOverlay: false,
  },
  {
    id: 4,
    bgGradient: "from-black/30 to-black/50",
    imageUrl: "/image-2.jpg",
    showOverlay: false,
  },
];
export default function WomenPoweringChange() {

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-[36px] font-[600] text-center mb-12 leading-[120%]">
          <span className="text-[#404040]">Women</span>{" "}
          <span className="text-[#FCB336]">Powering Change</span>
        </h2>

  
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="relative h-64 overflow-hidden rounded-2xl cursor-pointer group"
            >
              <Image
                src={card.imageUrl}
                alt={card.title || "Card image"}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {card.showOverlay && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              )}

              {card.showOverlay && (
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl sm:text-3xl font-bold text-orange-400 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
