"use client";

import { useEffect } from "react";

export default function WorkSamples() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <section className="w-full bg-[#F0F0F0] py-16">

      {/* Title */}
      <h2 className="text-center text-[28px] font-semibold text-black mb-10 fade-in opacity-0 translate-y-4">
        Work Samples
      </h2>

      <div className="max-w-[1200px] mx-auto grid grid-cols-4 gap-6">

        {/* ---------- ROW 1 ---------- */}
        <img
          src="/sample1.jpg"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[225px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />

        <img
          src="/sample2.jpg"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[385px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />

        <img
          src="/sample3.jpg"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[187px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />

        {/* ---------- VIDEO ---------- */}
        <div className="fade-in opacity-0 translate-y-4 w-[355px] h-[348px] rounded-[16px] overflow-hidden relative col-span-1 row-span-2 group shadow-md hover:shadow-xl transition">
          <video
            src="/video.mp4"
            className="w-full h-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            onMouseEnter={(e) => e.target.play()}
            onMouseLeave={(e) => e.target.pause()}
            poster="/sample5.png"
          />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-100 group-hover:opacity-0 transition duration-300">
            <div className="w-[56px] h-[56px] bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-md">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[16px] border-l-[#D0440E] translate-x-[2px]" />
            </div>
          </div>
        </div>

        {/* ---------- ROW 2 ---------- */}
        <img
          src="/sample4.png"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[310px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />

        <img
          src="/sample5.jpg"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[278px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />

        <img
          src="/sample6.jpg"
          loading="lazy"
          className="fade-in opacity-0 translate-y-4 w-[209px] h-[160px] rounded-[16px] object-cover col-span-1 transition duration-300 hover:scale-[1.03] hover:shadow-xl"
        />
      </div>

      {/* FADE-IN ANIMATION STYLES */}
      <style>{`
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-in-visible {
          opacity: 1 !important;
          transform: translateY(0px) !important;
        }
      `}</style>
    </section>
  );
}
