"use client";

import { MapPin, ChevronRight } from "lucide-react";
import { useState } from "react";
import Image from "next/image";



interface Program {
  id: number;
  category: string;
  title: string;
  description: string;
  location: string;
  status: string;
  image: string;
}




const programs: Program[] = [
  {
    id: 1,
    category: "Livestock Rearing",
    title: "The Goat Project",
    description:
      "The Goat Project encourages effective and sustainable goat rearing practices in Jharkhand and Bihar helping them earn an income by way of preparing and selling goat feed supplements.",
    location: "Bihar, Jharkhand",
    status: "Active",
    image: "/goat.jpg",
  },
  {
    id: 2,
    category: "Training in Retail Management",
    title: "Pragati",
    description:
      "COVID has changed working situations. To have employment opportunities in unorganized sectors, the program aimed to train 150 women in Delhi and Haryana.",
    location: "Delhi, Haryana",
    status: "Active",
    image: "/factory.jpg",
  },
  {
    id: 3,
    category: "E-rickshaw driving",
    title: "Vahini",
    description:
      "The Vahini project aims at opening up the mobility sector as a new opportunity for women in Jharkhand. Auto-driving is a male-dominated profession.",
    location: "Jahangirpuri",
    status: "Active",
    image: "/women-rickshaw.jpg",
  },
];



export default function SkillDevelopmentPrograms() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="w-full bg-gray-100 py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8 ml-8">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-[36px] font-[600] leading-[120%]">
            <span className="text-[#404040]">Skill</span>{" "}
            <span className="text-[#FCB336]">Development Programs</span>
          </h2>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 border border-orange-500 rounded-full px-4 py-2 text-sm font-medium transition"
          >
            View All <ChevronRight size={16} />
          </a>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
            {programs.map((program) => (
              <div
                key={program.id}
                className="group transition-all duration-300"
                onMouseEnter={() => setHoveredCard(program.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`bg-white rounded-lg overflow-hidden transition-all duration-300 ${
                    hoveredCard === program.id ? "shadow-md" : "shadow-sm"
                  }`}
                >
                  <div className="relative h-40 bg-gray-200 overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                      {program.status}
                    </span>
                  </div>

                  <div className="p-3">
                    <p className="text-xs text-orange-500 font-medium mb-1">
                      {program.category}
                    </p>

                    <h3 className="text-sm font-bold text-gray-900 mb-2">
                      {program.title}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                      {program.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-gray-700 text-xs mb-3">
                      <MapPin size={14} className="text-gray-500 flex-shrink-0" />
                      <span>{program.location}</span>
                    </div>

                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-600 font-medium text-xs transition"
                    >
                      Learn more <ChevronRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
