"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

// ----------------------------------
// TYPES
// ----------------------------------
interface Product {
  name: string;
  image: string;
}

interface Region {
  name: string;
  id: string;
}

// ----------------------------------
// DATA
// ----------------------------------
const regions: Region[] = [
  { name: "Rajasthan", id: "rajasthan" },
  { name: "Maharashtra", id: "maharashtra" },
  { name: "Punjab", id: "punjab" },
  { name: "Uttar Pradesh", id: "uttar-pradesh" },
  { name: "Gujarat", id: "gujarat" },
];

const products: Record<string, Product[]> = {
  rajasthan: [
    { name: "Blue Pottery", image: "/blue-pottery.jpg" },
    { name: "Jewelry", image: "/jhumka.jpg" },
    { name: "Marble Artifacts", image: "/marble.jpg" },
    { name: "Footwear", image: "/footwear.jpg" },
    { name: "Puppets", image: "/puppet.jpg" },
    { name: "Textiles", image: "/textiles.jpg" },
  ],
  maharashtra: [
    { name: "Kolhapuri Chappals", image: "/kolhapuri.jpg" },
    { name: "Paithani Saree", image: "/paithani.jpg" },
    { name: "Nashik Agarbatti", image: "/agarbatti.jpg" },
    { name: "Jaggery", image: "/jaggery.jpg" },
    { name: "Pottery", image: "/pottery.jpg" },
    { name: "Bandhani", image: "/bandhani.jpg" },
  ],
  punjab: [
    { name: "Phulkari Embroidery", image: "/phulkari.jpg" },
    { name: "Punjabi Juttis", image: "/juttis.jpg" },
    { name: "Lassi", image: "/lassi.jpg" },
    { name: "Bajra Khichdi", image: "/khichdi.jpg" },
    { name: "Pottery", image: "/punjabi-pottery.jpg" },
    { name: "Shawls", image: "/shawl.jpg" },
  ],
  "uttar-pradesh": [
    { name: "Lucknowi Chikankari", image: "/chikankari.jpg" },
    { name: "Benaras Silk", image: "/banaras-silk.jpg" },
    { name: "Inlay Work", image: "/inlay.jpg" },
    { name: "Pottery", image: "/punjabi-pottery.jpg" },
    { name: "Zari Work", image: "/zari.jpg" },
    { name: "Carpet", image: "/carpet.jpg" },
  ],
  gujarat: [
    { name: "Gujarati Embroidery", image: "/gujarat-emb.jpg" },
    { name: "Bandhani", image: "/bandhani-guj.jpg" },
    { name: "Pottery", image: "/punjabi-pottery.jpg" },
    { name: "Leather Puppets", image: "/puppet-guj.jpg" },
    { name: "Bead Work", image: "/bead-work.jpg" },
    { name: "Mirrors", image: "/mirror.jpg" },
  ],
};

// ----------------------------------
// COMPONENT
// ----------------------------------
export default function AuthenticLocalProducts() {
  const [activeRegion, setActiveRegion] = useState<string>("rajasthan");

  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2 className="text-[36px] font-semibold mb-8">
          <span className="text-[#404040]">Authentic</span>{" "}
          <span className="text-[#FCB336]">Local Products</span>
        </h2>

        {/* Region Tabs */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(region.id)}
                className={`px-4 py-2 font-semibold transition ${
                  activeRegion === region.id
                    ? "text-orange-500 border-b-2 border-orange-500"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>

          <a
            href="#"
            className="flex items-center gap-2 text-orange-500 font-semibold"
          >
            View All <ChevronRight size={16} />
          </a>
        </div>

        {/* Product Carousel */}
        <div className="overflow-x-auto scrollbar-hide pb-4">
          <div className="flex gap-4 min-w-max">
            {(products[activeRegion] || []).map((product, index) => (
              <div
                key={index}
                className="relative w-48 h-48 rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  unoptimized
                  className="w-full h-full object-cover"
                />
                <p className="absolute bottom-0 w-full bg-black/50 text-white text-center text-sm p-2">
                  {product.name}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
