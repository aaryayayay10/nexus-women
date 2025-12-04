import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface PhoneRequestData {
  id: string;
  professionalId: number;
  professionalName: string;
  phoneNumber: string;
  timestamp: string;
  status: "pending" | "approved" | "rejected";
}

interface PhoneRequestState {
  requests: PhoneRequestData[];
  revealedPhones: { [professionalId: number]: string };
  isLoading: boolean;
  error: string | null;
  lastRequestId: string | null;
}

const initialState: PhoneRequestState = {
  requests: [],
  revealedPhones: {},
  isLoading: false,
  error: null,
  lastRequestId: null,
};

// Async thunk → simulate API to request phone number
export const requestPhone = createAsyncThunk(
  "phoneRequest/requestPhone",
  async ({
    professionalId,
    professionalName,
  }: {
    professionalId: number;
    professionalName: string;
  }) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Random Indian phone number
    const phoneNumber =
      "+91 " + Math.floor(1000000000 + Math.random() * 9000000000);

    const requestData: PhoneRequestData = {
      id: Date.now().toString(),
      professionalId,
      professionalName,
      phoneNumber,
      timestamp: new Date().toISOString(),
      status: "approved",
    };

    return requestData;
  }
);

const phoneRequestSlice = createSlice({
  name: "phoneRequest",
  initialState,
  reducers: {
    clearRequestStatus: (state) => {
      state.error = null;
      state.lastRequestId = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(requestPhone.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(requestPhone.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests.push(action.payload);
        state.revealedPhones[action.payload.professionalId] =
          action.payload.phoneNumber;
        state.lastRequestId = action.payload.id;
      })
      .addCase(requestPhone.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.error?.message || "Failed to request phone number";
      });
  },
});

export const { clearRequestStatus, clearError } =
  phoneRequestSlice.actions;

export default phoneRequestSlice.reducer;
