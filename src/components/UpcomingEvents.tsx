"use client";

import { useState } from "react";
import { MapPin, Clock, Bookmark } from "lucide-react";

interface Event {
  id: number;
  date: number;
  month: string;
  color: string;
  title: string;
  description: string;
  location?: string;
  time: string;
  price: string | number;
  isFree: boolean;
}

const events: Event[] = [
  {
    id: 1,
    date: 15,
    month: "DECEMBER",
    color: "bg-[#27A3DA]",
    title: "Women's Empowerment Workshop",
    description:
      "A comprehensive workshop focusing on building leadership skills, financial literacy, and personal development for women entrepreneurs.",
    time: "10:00AM - 4:00PM",
    price: "Free",
    isFree: true,
  },
  {
    id: 2,
    date: 20,
    month: "DECEMBER",
    color: "bg-[#B485D8]",
    title: "Entrepreneurship Seminar",
    description:
      "Learn from successful women entrepreneurs about starting and scaling businesses, with insights on funding, marketing, and overcoming challenges.",
    location: "Business Hub, Mumbai",
    time: "2:00PM - 5:00PM",
    price: 1999,
    isFree: false,
  },
  {
    id: 3,
    date: 25,
    month: "DECEMBER",
    color: "bg-[#B18531]",
    title: "Health & Wellness Camp",
    description:
      "Free health check-ups, wellness sessions, and workshops on nutrition, mental health, and work-life balance for women and children.",
    location: "City Park, Bangalore",
    time: "9:00AM - 3:00PM",
    price: "Free",
    isFree: true,
  },
];

export default function UpcomingEvents() {
  const [savedEvents, setSavedEvents] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSavedEvents((prev) =>
      prev.includes(id) ? prev.filter((eid) => eid !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-gray-100 py-12 px-6 md:px-10">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-roboto text-[36px] font-semibold leading-[120%]">
          <span className="text-[#404040]">Upcoming</span>{" "}
          <span className="text-[#FCB336]">Events</span>
        </h2>

        <button className="flex items-center gap-2 rounded-full border-2 border-orange-500 px-4 py-2 text-sm font-medium text-orange-500 transition hover:bg-orange-50">
          View All →
        </button>
      </div>

      {/* Events List */}
      <div className="space-y-4 max-w-7xl mx-auto">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex flex-col gap-4 rounded-lg bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-start sm:justify-between"
          >
            {/* Left Section */}
            <div className="flex flex-1 gap-4">
              {/* Date Badge */}
              <div
                className={`${event.color} flex h-24 w-24 flex-shrink-0 flex-col items-center justify-center rounded-lg text-white`}
              >
                <div className="text-2xl font-bold">{event.date}</div>
                <div className="text-xs font-medium">{event.month}</div>
              </div>

              {/* Event Content */}
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {event.title}
                </h3>
                <p className="mb-3 text-sm text-gray-600">
                  {event.description}
                </p>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {event.isFree ? "Online" : event.location ?? "Not specified"}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>

                  <div className="font-medium text-gray-900">
                    {event.isFree ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      <>₹ {typeof event.price === "number" ? event.price.toFixed(2) : event.price}</>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex flex-shrink-0 items-center gap-3 sm:flex-col">
              <button
                onClick={() => toggleSave(event.id)}
                className="flex items-center justify-center text-gray-600 transition hover:text-orange-500"
                title="Save for Later"
              >
                <Bookmark
                  className="h-5 w-5"
                  fill={savedEvents.includes(event.id) ? "currentColor" : "none"}
                />
              </button>

              <button className="whitespace-nowrap rounded-full border-2 border-orange-500 px-6 py-2 text-sm font-medium text-orange-500 transition hover:bg-orange-50">
                Register Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
