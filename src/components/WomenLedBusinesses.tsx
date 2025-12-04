"use client";

export default function WomenLedBusinesses() {
  const businesses = [
    { id: 1, name: "Handicrafts", emoji: "🏺" },
    { id: 2, name: "Salons", emoji: "💄" },
    { id: 3, name: "Education", emoji: "📚" },
    { id: 4, name: "Female Chef", emoji: "👨‍🍳" },
    { id: 5, name: "Fashion", emoji: "🛍️" },
    { id: 6, name: "Healthcare", emoji: "🩺" },
    { id: 7, name: "Home & Decor", emoji: "🌿" },
    { id: 8, name: "Interior Design", emoji: "🏠" },
    { id: 9, name: "Creative Art", emoji: "🎨" },
  ];

  return (
    <section className="bg-gray-100 py-16 px-4 md:px-8 lg:px-12">
      <div>
        <div className="text-center mb-12">
          <h2 className="text-[36px] font-[600] font-[family-name:var(--font-roboto)] leading-[120%] tracking-[0%]">
            <span className="text-[#404040]">Popular Women Led</span>{" "}
            <span className="text-[#FCB336]">Businesses</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-x-24 gap-y-8 justify-between">
          {businesses.map((business) => (
            <div
              key={business.id}
              className="w-[438px] h-[150px] bg-white rounded-[16px] p-6 flex items-center gap-6 border border-[#D9D9D9] shadow-[0px_0px_14px_-2px_#00000012] cursor-pointer group"
            >
              <div className="text-5xl flex-shrink-0">{business.emoji}</div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">
                  {business.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
