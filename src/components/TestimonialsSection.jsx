"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    id: 1,
    text: "Priya’s creativity, speed, and professionalism helped us stand out online. Highly recommended!",
    name: "Sanjit Rao",
    role: "CEO, PixelX Solutions",
    avatar: "/avatar1.png",
  },
  {
    id: 2,
    text: "A fantastic designer with a strong understanding of brand identity. Great collaboration!",
    name: "Anjali Dixit",
    role: "Founder, Clay Studio",
    avatar: "/avatar2.png",
  },
  {
    id: 3,
    text: "Visually stunning designs delivered before deadlines. Amazing experience overall!",
    name: "Riya Patel",
    role: "Creative Director",
    avatar: "/avatar3.png",
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  // Auto-cycle cards
  useEffect(() => {
    if (!inView) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section ref={ref} className="py-20 bg-[#F4F4F4]">
      <h2 className="text-center text-[22px] font-semibold mb-10">Testimonials</h2>

      <div className="flex justify-center gap-6 px-6">

        {testimonials.map((item, i) => {
          const isActive = i === index;

          return (
            <motion.div
              key={i}
              animate={{
                scale: isActive ? 1 : 0.85,
                opacity: isActive ? 1 : 0.6,
                y: isActive ? 0 : 20,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`
                w-[330px] 
                bg-white p-6 rounded-xl shadow-md 
                transition-all
                ${isActive ? "z-20" : "z-10"}
              `}
            >
              <p className="text-gray-700 text-[14px] leading-[20px]">
                “{item.text}”
              </p>

              <div className="mt-6 flex items-center gap-3">
                <img
                  src={item.avatar}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-[#D9693E]">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          );
        })}

      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-[#D9693E] w-4" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
