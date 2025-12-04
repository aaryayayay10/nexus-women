import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface EnquiryData {
  id: string;
  professionalId: number;
  professionalName: string;
  message: string;
  timestamp: string;
  status: "pending" | "sent" | "failed";
}

interface EnquiryState {
  enquiries: EnquiryData[];
  isLoading: boolean;
  error: string | null;
  lastEnquiryId: string | null;
}

const initialState: EnquiryState = {
  enquiries: [],
  isLoading: false,
  error: null,
  lastEnquiryId: null,
};

// Async thunk to simulate sending enquiry
export const sendEnquiry = createAsyncThunk(
  "enquiry/sendEnquiry",
  async ({
    professionalId,
    professionalName,
    message,
  }: {
    professionalId: number;
    professionalName: string;
    message: string;
  }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const enquiryData: EnquiryData = {
      id: Date.now().toString(),
      professionalId,
      professionalName,
      message,
      timestamp: new Date().toISOString(),
      status: "sent",
    };

    return enquiryData;
  }
);

const enquirySlice = createSlice({
  name: "enquiry",
  initialState,
  reducers: {
    clearEnquiryStatus: (state) => {
      state.error = null;
      state.lastEnquiryId = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendEnquiry.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendEnquiry.fulfilled, (state, action) => {
        state.isLoading = false;
        state.enquiries.push(action.payload);
        state.lastEnquiryId = action.payload.id;
      })
      .addCase(sendEnquiry.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error?.message || "Failed to send enquiry";
      });
  },
});

export const { clearEnquiryStatus, clearError } = enquirySlice.actions;
export default enquirySlice.reducer;
