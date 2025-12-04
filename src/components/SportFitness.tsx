"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { addToCart } from "@/features/cart/cartSlice";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  badge: string;
  image: string;
}

const categories = ["Yoga", "Zumba", "Nutrition", "Dance", "Sports", "Mental Health"];

const products: Record<string, Product[]> = {
  Yoga: [
    { id: 1, name: "Yoga Mat", price: 50, description: "Durable non-slip yoga mat designed for comfort and stability. Perfect for every pose.", badge: "Best Seller", image: "/yoga-mat.jpg" },
    { id: 2, name: "Resistance Band", price: 50, description: "Durable non-slip yoga mat designed for comfort and stability. Perfect for every pose.", badge: "Best Seller", image: "/belt.jpg" },
    { id: 3, name: "Meditation Mala", price: 50, description: "Durable non-slip yoga mat designed for comfort and stability. Perfect for every pose.", badge: "Best Seller", image: "/mala.jpg" },
    { id: 4, name: "Dumbbells", price: 50, description: "Durable non-slip yoga mat designed for comfort and stability. Perfect for every pose.", badge: "Best Seller", image: "/dumbell.jpg" },
    { id: 5, name: "Slam ball", price: 50, description: "Durable non-slip yoga mat designed for comfort and stability. Perfect for every pose.", badge: "Best Seller", image: "/slam-ball.jpg" },
  ],
  Zumba: [
    { id: 1, name: "Dance Shoes", price: 75, description: "Professional dance shoes for zumba and aerobics classes.", badge: "Popular", image: "/zumba-shoes.jpg" },
    { id: 2, name: "Zumba Belt", price: 45, description: "Comfortable waist belt for zumba training.", badge: "Popular", image: "/zumba-belt.jpg" },
  ],
  Nutrition: [
    { id: 1, name: "Protein Powder", price: 60, description: "High-quality protein supplement for fitness enthusiasts.", badge: "Best Seller", image: "/protein-powder.jpg" },
  ],
  Dance: [
    { id: 1, name: "Dance Mat", price: 55, description: "Professional-grade dance mat for practice.", badge: "Popular", image: "/dance-mat.jpg" },
  ],
  Sports: [
    { id: 1, name: "Sport Shoes", price: 80, description: "Professional sports footwear for various activities.", badge: "Best Seller", image: "/shoes.jpg" },
  ],
  "Mental Health": [
    { id: 1, name: "Meditation Cushion", price: 55, description: "Comfortable cushion for meditation practice.", badge: "Popular", image: "/meditation-cushion.jpg" },
  ],
};

const categoryDescriptions: Record<string, { title: string; description: string; location: string }> = {
  Yoga: {
    title: "Discover peace and balance with expert-led yoga sessions",
    description:
      "Book classes that help improve flexibility, strength, and mindfulness right from your local trainers.",
    location: "All Centers",
  },
  Zumba: {
    title: "Get fit while having fun with high-energy zumba classes",
    description: "Join our exciting zumba sessions designed to improve cardiovascular health.",
    location: "All Centers",
  },
  Nutrition: {
    title: "Learn about proper nutrition for your wellness",
    description: "Expert nutrition consultants guide you through healthy eating habits.",
    location: "Online",
  },
  Dance: {
    title: "Master various dance forms with professional instructors",
    description: "Learn from experienced dancers in a supportive environment.",
    location: "All Centers",
  },
  Sports: {
    title: "Enhance your athletic performance with sports training",
    description: "Professional coaches provide personalized training programs.",
    location: "All Centers",
  },
  "Mental Health": {
    title: "Support your mental wellness through guided activities",
    description: "Expert counselors and instructors offer holistic mental health solutions.",
    location: "Online & Centers",
  },
};

export default function SportsFitness() {
  const [activeCategory, setActiveCategory] = useState<string>("Yoga");
  const dispatch = useAppDispatch();

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({
      id: product.id,
      title: product.name,
      price: product.price,
      image: product.image,
    }));
    toast.success("Item added to cart! Proceed to checkout.", {
      duration: 4000,
    });
  };

  const currentProducts = products[activeCategory] || [];
  const categoryInfo = categoryDescriptions[activeCategory] || { title: "", description: "", location: "" };

  return (
    <section className="w-full bg-gradient-to-b from-gray-100 to-gray-50 py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between md:mb-12">
          <h2 className="text-[36px] font-[600] leading-[120%] tracking-[0%]">
            <span className="text-[#404040]">Sports &</span> <span className="text-[#FCB336]">Fitness</span>
          </h2>
          <a href="#" className="flex items-center gap-1 text-orange-500 hover:text-orange-600 text-sm md:text-base">
            View All <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Sports & Fitness Container with Border - Full Width */}
      <div className="rounded-2xl border-2 border-purple-400 bg-gradient-to-br from-teal-700 to-teal-800 p-6 md:p-8 lg:p-10">
        <div className="mx-auto max-w-7xl">
          {/* Category Tabs */}
          <div className="mb-6 flex flex-wrap gap-2 border-b border-teal-600 pb-4 md:gap-4 md:pb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-2 text-sm font-medium transition-all md:px-4 md:text-base ${
                  activeCategory === category ? "border-b-2 border-orange-500 text-orange-400" : "text-gray-300 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Description and Button */}
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:mb-8">
            <div className="flex-1">
              <p className="text-gray-200 text-sm md:text-base leading-relaxed">{categoryInfo.description}</p>
            </div>
            <button className="flex-shrink-0 rounded-full border border-gray-300 px-4 py-2 text-gray-200 hover:bg-gray-200 hover:text-teal-800 transition-colors text-sm whitespace-nowrap">
              View Instructors
            </button>
          </div>

          {/* Products Grid */}
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {currentProducts.map((product) => (
              <div
                key={product.id}
                className="group flex-shrink-0 flex flex-col rounded-[12px] bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                style={{ width: 240, height: 280 }}
              >
                <div className="relative h-32 bg-gray-200 overflow-hidden">
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    {product.badge}
                  </div>

                  <Image src={product.image} alt={product.name} fill unoptimized className="object-cover" />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h3 className="text-gray-900 text-sm md:text-base mb-1 font-normal">{product.name}</h3>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                  <div className="mt-auto">
                    <div className="mb-3 text-lg font-bold text-gray-900">₹{product.price}.00</div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="text-orange-500 hover:text-orange-600 transition-colors cursor-pointer text-xs"
                      aria-label={`Buy ${product.name}`}
                    >
                      Buy Now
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
