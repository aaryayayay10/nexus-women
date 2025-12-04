"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState("hourly");

  // animation controls
  const controls = useAnimation();
  const { ref, inView } = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView]);

  const tabs = [
    { key: "hourly", label: "Hourly" },
    { key: "service", label: "Service-Based" },
    { key: "package", label: "Packages" },
  ];

  return (
    <section ref={ref} className="w-full py-16 bg-[#F4F4F4]">
      {/* Title */}
      <motion.h2
        className="text-center text-[22px] font-semibold mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        Pricing/Packages
      </motion.h2>

      {/* Tabs */}
      <motion.div
        className="flex justify-center gap-8 mb-6"
        initial={{ opacity: 0 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, transition: { delay: 0.3, duration: 0.6 } },
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`text-sm font-medium pb-1 transition-all ${
              activeTab === tab.key
                ? "text-[#F0632D] border-b-2 border-[#F0632D]"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Content Box */}
      <motion.div
        className="max-w-[900px] mx-auto bg-white border rounded-md p-4 text-gray-700"
        initial={{ opacity: 0, y: 30 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.6 } },
        }}
      >
        {activeTab === "hourly" && (
          <p>Hourly Price: ₹400–₹1200 per hour (depends on service)</p>
        )}

        {activeTab === "service" && (
          <p>Each service has a fixed pricing based on complexity & duration.</p>
        )}

        {activeTab === "package" && (
          <p>
            Packages available for Branding, Logo Set, Social Media Kit, and more.
          </p>
        )}
      </motion.div>
    </section>
  );
}
