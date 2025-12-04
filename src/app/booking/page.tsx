"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle, Calendar, Clock, User, ArrowLeft } from "lucide-react";
import Image from "next/image";

import { useAppSelector } from "@/hooks/useAppSelector";
import type { RootState } from "@/lib/store";

type Booking = {
  id: string;
  mentorId?: number;
  mentorName?: string;
  mentorRole?: string;
  mentorImage?: string;
  sessionType?: "free" | "paid";
  date?: string;
  time?: string;
  price?: string;
  contactInfo?: { name?: string; email?: string; message?: string };
};

export default function BookingConfirmationPage() {
  const router = useRouter();
  const bookings = useAppSelector((s: RootState) => s.bookings.bookings as Booking[]);
  const latestBooking = bookings?.[bookings.length - 1] as Booking | undefined;
  const [bookingData, setBookingData] = useState<Booking | null>(latestBooking || null);

  useEffect(() => {
    if (!latestBooking) {
      const timer = setTimeout(() => router.push("/"), 3000);
      return () => clearTimeout(timer);
    }
  }, [latestBooking, router]);

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
          <p className="text-sm text-gray-500 mt-2">Redirecting to home page in a few seconds...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {bookingData.sessionType === "free" ? "Contact Request Sent!" : "Session Booked Successfully!"}
          </h1>

          <p className="text-gray-600 mb-8">
            {bookingData.sessionType === "free"
              ? "Your contact request has been sent to the mentor. They will get back to you soon."
              : "Your session has been confirmed. Check your email for details."}
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <Image
                  src={bookingData.mentorImage || "/placeholder.svg"}
                  alt={bookingData.mentorName || "Mentor"}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div className="text-left">
                  <h3 className="font-medium text-gray-900">{bookingData.mentorName}</h3>
                  <p className="text-sm text-gray-600">{bookingData.mentorRole}</p>
                </div>
                <div className="ml-auto">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    bookingData.sessionType === "free" ? "bg-green-100 text-green-800" : "bg-pink-100 text-pink-800"
                  }`}>
                    {bookingData.sessionType === "free" ? "Free Session" : `Paid • ${bookingData.price}`}
                  </span>
                </div>
              </div>

              {bookingData.sessionType === "paid" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div className="text-left">
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="text-sm font-medium text-gray-900">
                        {bookingData.date ? new Date(bookingData.date).toLocaleDateString() : "-"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <div className="text-left">
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="text-sm font-medium text-gray-900">{bookingData.time || "-"}</p>
                    </div>
                  </div>
                </div>
              )}

              {bookingData.sessionType === "free" && bookingData.contactInfo && (
                <div className="p-4 bg-white rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900">Contact Information</span>
                  </div>
                  <p className="text-sm text-gray-600">Name: {bookingData.contactInfo.name}</p>
                  <p className="text-sm text-gray-600">Email: {bookingData.contactInfo.email}</p>
                  {bookingData.contactInfo.message && <p className="text-sm text-gray-600 mt-2">Message: {bookingData.contactInfo.message}</p>}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button onClick={() => router.push("/")} className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">Back to Home</button>
            <button onClick={() => router.push("/wishlist")} className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600">View My Bookings</button>
          </div>
        </div>
      </div>
    </div>
  );
}
