"use client";

import Link from "next/link";
import {
  Heart,
  Trash2,
  Calendar,
  MapPin,
  Clock,
  ShoppingBag,
  User,
  Trophy,
} from "lucide-react";

import { useAppSelector } from "@/hooks/useAppSelector";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { removeFromWishlist, clearWishlist } from "@/features/Wishlist/wishlistSlice";
import type { RootState } from "@/lib/store";

interface WishlistItem {
  id: number | string;
  type: "event" | "mentor" | "product" | "story" | string;
  data?: Record<string, unknown>; // More specific than any
}

const getIconForType = (type: string) => {
  switch (type) {
    case "event":
      return Calendar;
    case "product":
      return ShoppingBag;
    case "mentor":
      return User;
    case "story":
      return Trophy;
    default:
      return Heart;
  }
};

export default function WishlistPage() {
  const dispatch = useAppDispatch();

  const wishlistItems = useAppSelector(
    (state: RootState) => state.wishlist.items as WishlistItem[]
  );

  const handleRemoveItem = (id: number | string) => {
    dispatch(removeFromWishlist(id)); //used for reducer
  };

  const handleClearAll = () => {
    dispatch(clearWishlist());
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="h-8 w-8 text-red-500" />
              <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
            </div>

            {wishlistItems.length > 0 && (
              <button
                onClick={handleClearAll}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Clear All
              </button>
            )}
          </div>

          <p className="mt-2 text-gray-600">
            {wishlistItems.length === 0
              ? "Your wishlist is empty. Start saving items you're interested in!"
              : `You have ${wishlistItems.length} item${wishlistItems.length > 1 ? "s" : ""
              } saved.`}
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">No items saved yet</h2>
            <p className="text-gray-500 mb-6">Browse our events, products, and mentors to add items.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Explore Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {wishlistItems.map((item) => {
              const IconComponent = getIconForType(item.type);

              return (
                <div
                  key={`${item.type}-${item.id}`}
                  className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-orange-600" />
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-medium text-orange-600 uppercase tracking-wide">
                                {item.type}
                              </span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">ID: {item.id}</span>
                            </div>

                            {item.type === "event" && item.data && (
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                  {String(item.data.title)}
                                </h3>

                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                  {String(item.data.description)}
                                </p>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>{String(item.data.date)} {String(item.data.month)}</span>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{String(item.data.time)}</span>
                                  </div>


                                  {item.data.location != null && (
                                    <div className="flex items-center gap-1">
                                      <MapPin className="h-4 w-4" />
                                      <span>{String(item.data.location)}</span>
                                    </div>
                                  )}



                                  <div className="font-medium text-gray-900">
                                    {item.data.isFree ? (
                                      <span className="text-green-600">Free</span>
                                    ) : (
                                      <span>₹{String(item.data.price)}</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.type === "mentor" && item.data && (
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                  {String(item.data.name)}
                                </h3>

                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                  {String(item.data.description)}
                                </p>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    <span>{String(item.data.role)}</span>
                                  </div>

                                  <div className="font-medium text-gray-900">
                                    {item.data.status === "Free" ? (
                                      <span className="text-green-600">Free</span>
                                    ) : (
                                      <span>{String(item.data.price)}</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.type !== "event" && item.type !== "mentor" && (
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                  {item.type}
                                </h3>
                                <p className="text-sm text-gray-600">
                                  No preview available for this item type.
                                </p>
                              </div>
                            )}
                          </div>

                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            title="Remove from wishlist"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
