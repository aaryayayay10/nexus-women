"use client";

import { useDispatch } from "react-redux";
import { requestPhone, clearRequestStatus } from "../Features/PhoneRequest/phoneRequestSlice";
import { useAppSelector } from "../hooks/useAppSelector";

interface PhoneRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  professionalId: number;
  professionalName: string;
}

export default function PhoneRequestModal({ isOpen, onClose, professionalId, professionalName }: PhoneRequestModalProps) {
  const dispatch = useDispatch();
  const { isLoading, error, revealedPhones, lastRequestId } = useAppSelector((state) => state.phoneRequest);

  const revealedPhone = revealedPhones[professionalId];

  const handleRequest = async () => {
    try {
      await dispatch(requestPhone({
        professionalId,
        professionalName,
      })).unwrap();
      // Close modal after successful request
      setTimeout(() => {
        onClose();
        dispatch(clearRequestStatus());
      }, 2000);
    } catch (error) {
      // Error is handled by the slice
    }
  };

  const handleClose = () => {
    dispatch(clearRequestStatus());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Request Phone Number</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Request the phone number for <span className="font-medium">{professionalName}</span>
          </p>
        </div>

        {revealedPhone && lastRequestId && !error && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-800 mb-2">✓ Phone number revealed!</p>
            <p className="text-lg font-semibold text-green-900">{revealedPhone}</p>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {!revealedPhone && (
          <div className="mb-6">
            <div className="bg-orange-50 border border-orange-200 rounded-md p-4">
              <div className="flex items-center mb-2">
                <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                <p className="text-sm font-medium text-orange-800">Phone Number Request</p>
              </div>
              <p className="text-sm text-orange-700">
                Your request will be processed and the phone number will be revealed if approved.
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
            disabled={isLoading}
          >
            Cancel
          </button>
          {!revealedPhone && (
            <button
              onClick={handleRequest}
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Requesting..." : "Request Phone"}
            </button>
          )}
          {revealedPhone && (
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
