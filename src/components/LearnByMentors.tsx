"use client";

import { useState } from "react";
import Image from "next/image";
import { Bookmark } from "lucide-react";

interface Mentor {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
  status: "Free" | "Paid";
  price: string;
  skills: string[];
}

const mentorsData: Mentor[] = [
  {
    id: 1,
    name: "Dr. Anjali Mehra",
    role: "Leadership Coach & HR Consultant",
    description:
      "Guiding women to lead with confidence and excel in their careers through personalized coaching and strategic advice.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    status: "Free",
    price: "₹ 00.00",
    skills: ["Career Growth", "Confidence Building", "Workplace Skills"],
  },
  {
    id: 2,
    name: "Ritu Sharma",
    role: "Entrepreneur & Financial Literacy Trainer",
    description:
      "Helping women achieve financial freedom and build sustainable businesses with practical strategies and mentorship.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    status: "Paid",
    price: "₹ 399.00",
    skills: [
      "Entrepreneurship",
      "Financial Independence",
      "Small Business Strategy",
    ],
  },
  {
    id: 3,
    name: "Neha Kapoor",
    role: "Personal Branding & Communication Coach",
    description:
      "Empowering women to build strong personal brands and master communication skills for professional success.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    status: "Paid",
    price: "₹ 999.00",
    skills: ["Personality Development", "Personal Branding", "Public Speaking"],
  },
  {
    id: 4,
    name: "Priya Singh",
    role: "Digital Marketing Expert",
    description:
      "Teaching women how to leverage digital platforms for business growth and online presence enhancement.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    status: "Paid",
    price: "₹ 599.00",
    skills: ["Digital Marketing", "Social Media Strategy", "Content Creation"],
  },
  {
    id: 5,
    name: "Kavita Rao",
    role: "Wellness & Life Coach",
    description:
      "Supporting women in achieving work-life balance through holistic wellness practices and life coaching.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    status: "Free",
    price: "₹ 00.00",
    skills: ["Wellness Coaching", "Stress Management", "Life Balance"],
  },
];

export default function LearnByMentors() {
  const [savedMentors, setSavedMentors] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSavedMentors((prev) =>
      prev.includes(id)
        ? prev.filter((mId) => mId !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-gray-100 py-12 px-4 md:px-8">
      <div className="max-w-7xl text-left ml-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2>
            <span
              className="font-roboto font-semibold text-[36px] text-[#404040]"
            >
              Learn By
            </span>{" "}
            <span
              className="font-roboto font-semibold text-[36px] text-[#FCB336]"
            >
              Industry Mentors
            </span>
          </h2>

          <a
            href="#"
            className="text-orange-500 hover:text-orange-600 text-sm font-medium flex items-center gap-2 border border-orange-500 rounded-full px-4 py-2"
          >
            View more
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>

        {/* Mentors Grid */}
        <div className="flex justify-center">
          <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory scrollbar-hide max-w-[1600px]">
            {mentorsData.map((mentor) => (
              <div
                key={mentor.id}
                className="flex-shrink-0 w-72 h-96 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <Image
                    src={mentor.image}
                    alt={mentor.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />

                  {/* Status Badge */}
                  <div
                    className={`absolute top-3 right-3 px-3 py-1 rounded-md text-white text-xs font-semibold ${
                      mentor.status === "Free" ? "bg-green-500" : "bg-pink-500"
                    }`}
                  >
                    {mentor.status}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow">
                  <p className="text-orange-500 text-xs font-medium mb-1">
                    {mentor.role}
                  </p>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {mentor.name}
                  </h3>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {mentor.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {mentor.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-900 font-semibold text-sm mb-3">
                    {mentor.price} Per Hour
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3 items-center mt-auto">
                    <button className="flex-1 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-4 py-2 rounded-full text-sm font-medium transition-colors">
                      Book a Session
                    </button>

                    <button
                      onClick={() => toggleSave(mentor.id)}
                      className="flex items-center gap-1 px-3 py-1 rounded-full hover:bg-gray-50 transition-colors"
                      title="Save Profile"
                    >
                      <Bookmark
                        size={14}
                        className={
                          savedMentors.includes(mentor.id)
                            ? "fill-orange-500 text-orange-500"
                            : "text-gray-600"
                        }
                      />
                      <span className="text-xs text-gray-700 whitespace-nowrap">
                        Save
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
