"use client";

import Image from "next/image";

export default function PastelVasesBanner() {
  return (
    <section className="relative w-full bg-gradient-to-r from-gray-300 to-gray-200 py-20 px-4 overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/vases.jpg"
          alt="Pastel Vases Background"
          fill
          unoptimized
          className="object-cover object-center opacity-90"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-start justify-start">
        
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4 leading-tight drop-shadow-md">
          Pastel Vases
        </h2>

        <p className="text-white text-lg mb-8 max-w-lg leading-relaxed drop-shadow">
          Discover unique designs that blend artistry and sophistication for your home décor collection.
        </p>

        <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-full transition-colors duration-300 shadow-lg">
          Shop the Pastel Vases Collection Now
        </button>

      </div>
    </section>
  );
}
