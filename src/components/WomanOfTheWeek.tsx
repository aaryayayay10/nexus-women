"use client";

import Image from "next/image";

export default function WomanOfTheWeek() {
  return (
    <section className="w-full bg-white py-12">
      <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg mx-0">
        <div className="relative w-full h-[420px] md:h-[500px]">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-03%20142445-fedZV4nIQqeGlFUX6vXF3v9ZmwVo5x.png"
            alt="Woman of the Week - Reet Deole from Reet Technologies"
            fill
            unoptimized
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
