"use client";

import { useState } from "react";
import Image from "next/image";

interface Story {
  id: number;
  title: string;
  description: string;
  image: string;
}

const stories: Story[] = [
  {
    id: 1,
    title: "Sakshi Verma: The Calligrapher",
    description:
      "Sakshi Verma transformed her passion for calligraphy into a thriving business, teaching women the art of beautiful writing and empowering them through creative expression.",
    image: "/calligrapher.jpg",
  },
  {
    id: 2,
    title: "Priya Sharma: The Artisan Weaver",
    description:
      "Priya Sharma revived traditional weaving techniques, creating sustainable fashion that celebrates Indian heritage while providing livelihoods to rural women artisans.",
    image: "/calligrapher.jpg",
  },
  {
    id: 3,
    title: "Anjali Mehta: Tech Entrepreneur",
    description:
      "Anjali Mehta founded a successful tech startup focused on women's safety apps, breaking barriers in the male-dominated tech industry and inspiring the next generation.",
    image: "/calligrapher.jpg",
  },
  {
    id: 4,
    title: "Kavita Singh: Social Entrepreneur",
    description:
      "Kavita Singh established a network of women-led cooperatives, empowering rural women through fair trade practices and sustainable agriculture initiatives.",
    image: "/calligrapher.jpg",
  },
  {
    id: 5,
    title: "Meera Patel: Healthcare Innovator",
    description:
      "Meera Patel developed affordable healthcare solutions for underserved communities, combining medical expertise with entrepreneurial spirit to improve women's health outcomes.",
    image: "/calligrapher.jpg",
  },
];

export default function SuccessStories() {
  const [currentPage, setCurrentPage] = useState(0);

  const cardsPerPage = 4;
  const totalPages = Math.ceil(stories.length / cardsPerPage);

  const visibleStories = stories.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  return (
    <section className="w-full bg-gray-100 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="mb-12 text-center">
          <h2 className="font-roboto font-semibold text-[36px] leading-[120%]">
            <span className="text-[#404040]">Success</span>{" "}
            <span className="text-[#FCB336]">Stories</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 ml-4">
          {visibleStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative w-full h-48 bg-gray-300">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {story.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {story.description}
                </p>
                <a
                  href="#"
                  className="text-orange-500 font-medium text-sm hover:underline"
                >
                  Read more
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentPage === index ? "bg-orange-500" : "bg-gray-400"
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
