"use client";

import { motion } from "framer-motion";

export default function ServicesSection() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  };

  return (
    <section className="w-full bg-[#234956] py-16">
      <div className="max-w-[1200px] mx-auto flex items-start gap-0 px-6">

        <motion.h2
          className="text-white font-semibold whitespace-nowrap"
          style={{
            fontSize: "32px",
            lineHeight: "20px",
          }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Services
        </motion.h2>

        <motion.div
          className="flex gap-10 justify-end ml-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >

          <motion.div
            className="bg-white rounded-[16px] p-6"
            style={{
              width: "300px",
              height: "300px",
              boxShadow: "0px 0px 21.6px -12px rgba(0,0,0,0.14)",
            }}
            variants={cardVariants}
          >
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: "40px",
                height: "40px",
                background: "#FAECE7",
                color: "#D0440E",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              01
            </div>

            <h3 className="mt-4 font-semibold text-[#36393A] text-[16px] leading-[20px]">
              Logo and Brand Identity Design
            </h3>

            <p className="mt-3 text-[14px] leading-[20px] text-[#36393A]">
              Creating distinct logos and cohesive brand visuals that help
              businesses communicate their values and stand out. This includes
              custom logo marks, color palettes, brand typography, and usage
              guidelines for consistent branding across all media.
            </p>

            <p className="mt-4 font-medium text-[14px] text-[#D0440E] cursor-pointer">
              Learn more
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            className="bg-white rounded-[16px] p-6"
            style={{
              width: "300px",
              height: "300px",
              boxShadow: "0px 0px 21.6px -12px rgba(0,0,0,0.14)",
            }}
            variants={cardVariants}
          >
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: "40px",
                height: "40px",
                background: "#FAECE7",
                color: "#D0440E",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              02
            </div>

            <h3 className="mt-4 font-semibold text-[#36393A] text-[16px] leading-[20px]">
              Social Media Content Creation
            </h3>

            <p className="mt-3 text-[14px] leading-[20px] text-[#36393A]">
              Designing engaging social media graphics such as posts, banners,
              and highlight covers optimized for platforms like Instagram,
              Facebook and LinkedIn. Focused on visually amplifying brand
              messaging and improving audience interaction.
            </p>

            <p className="mt-4 font-medium text-[14px] text-[#D0440E] cursor-pointer">
              Learn more
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            className="bg-white rounded-[16px] p-6"
            style={{
              width: "300px",
              height: "300px",
              boxShadow: "0px 0px 21.6px -12px rgba(0,0,0,0.14)",
            }}
            variants={cardVariants}
          >
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: "40px",
                height: "40px",
                background: "#FAECE7",
                color: "#D0440E",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              03
            </div>

            <h3 className="mt-4 font-semibold text-[#36393A] text-[16px] leading-[20px]">
              Poster, Brochure, and Flyer Design
            </h3>

            <p className="mt-3 text-[14px] leading-[20px] text-[#36393A]">
              Crafting print and digital promotional materials including posters,
              brochures, and flyers. Designs are tailored to capture attention
              and deliver information clearly for events, campaigns, and
              promotions.
            </p>

            <p className="mt-4 font-medium text-[14px] text-[#D0440E] cursor-pointer">
              Learn more
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
