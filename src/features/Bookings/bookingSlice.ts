import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Booking {
  id: string;
  mentorId: number;
  mentorName: string;
  mentorRole: string;
  mentorImage: string;
  sessionType: "free" | "paid";
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  price?: string;
  contactInfo?: {
    name: string;
    email: string;
    message: string;
  };
  createdAt: string;
}

interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingsState = {
  bookings: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    bookSession: (
      state,
      action: PayloadAction<Omit<Booking, "id" | "status" | "createdAt">>
    ) => {
      const newBooking: Booking = {
        ...action.payload,
        id: Date.now().toString(),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      state.bookings.push(newBooking);
    },

    updateBookingStatus: (
      state,
      action: PayloadAction<{ id: string; status: Booking["status"] }>
    ) => {
      const booking = state.bookings.find((b) => b.id === action.payload.id);
      if (booking) {
        booking.status = action.payload.status;
      }
    },

    cancelBooking: (state, action: PayloadAction<string>) => {
      const booking = state.bookings.find((b) => b.id === action.payload);
      if (booking) {
        booking.status = "cancelled";
      }
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  bookSession,
  updateBookingStatus,
  cancelBooking,
  setLoading,
  setError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
