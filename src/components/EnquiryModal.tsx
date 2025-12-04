"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { sendEnquiry, clearEnquiryStatus } from "../Features/Enquiry/enquirySlice";
import { useAppSelector } from "../hooks/useAppSelector";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  professionalId: number;
  professionalName: string;
}

export default function EnquiryModal({ isOpen, onClose, professionalId, professionalName }: EnquiryModalProps) {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { isLoading, error, lastEnquiryId } = useAppSelector((state) => state.enquiry);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      try {
        await dispatch(sendEnquiry({
          professionalId,
          professionalName,
          message: message.trim()
        })).unwrap();
        setMessage("");
        // Close modal after successful submission
        setTimeout(() => {
          onClose();
          dispatch(clearEnquiryStatus());
        }, 2000);
      } catch (error) {
        // Error is handled by the slice
      }
    }
  };

  const handleClose = () => {
    setMessage("");
    dispatch(clearEnquiryStatus());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Send Enquiry</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Send an enquiry to <span className="font-medium">{professionalName}</span>
          </p>
        </div>

        {lastEnquiryId && !error && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-800">✓ Enquiry sent successfully!</p>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your enquiry message..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              rows={4}
              required
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending..." : "Send Enquiry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
