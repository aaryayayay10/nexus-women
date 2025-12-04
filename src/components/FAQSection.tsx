"use client";

import { useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Is Nexus India suitable for small businesses?",
    answer:
      "Yes, Nexus India is designed to support small businesses by offering affordable solutions, scalable services, and strong customer support.",
  },
  {
    question: "Does Nexus India offer customer support?",
    answer:
      "Absolutely! We provide responsive customer support to help you throughout your journey.",
  },
  {
    question: "Can I update or modify my services?",
    answer:
      "Yes, our platform allows flexible modifications so you can adjust services as your business grows.",
  },
  {
    question: "Is the platform beginner-friendly?",
    answer:
      "Yes! Our interface is simple, intuitive, and designed for users with no technical background.",
  },
  {
    question: "Does Nexus India help women entrepreneurs?",
    answer:
      "Yes, our mission includes empowering women entrepreneurs through resources, mentorship, and growth opportunities.",
  },
  {
    question: "Are there hidden fees?",
    answer:
      "No, we maintain complete transparency with pricing and billing.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your services at any time without any penalties.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We use industry-standard security protocols to ensure your data is always protected.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-[#f4f4f4] py-12 px-6 md:px-10 font-[Manrope]">
      {/* Title */}
      <h2 className="text-center mb-10 font-roboto font-semibold text-[36px] leading-[120%]">
        <span className="text-[#404040]">Your Questions,</span>{" "}
        <span className="text-[#FCB336]">Answered!</span>
      </h2>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto">
        {faqs.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-md"
          >
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left font-medium text-[#333333] text-[15px] md:text-base hover:text-[#F7941D] transition-all"
            >
              {item.question}
              <span
                className={`text-[#F7941D] text-xl transition-transform duration-300 ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
              >
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeIndex === index ? "max-h-40 px-6 pb-4" : "max-h-0 px-6"
              }`}
            >
              <p className="text-sm text-gray-600 leading-relaxed">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
