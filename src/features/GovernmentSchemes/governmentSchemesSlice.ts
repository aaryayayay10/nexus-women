// use 3 mains (all fetched successfully!)
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Scheme {
  id: number;
  name: string;
  abbreviation: string;
  color: string;
  icon: string;
  link: string;
  description: string;
}

// locate to json 
export interface GovernmentSchemesState {
  schemes: Scheme[];
  selectedScheme: Scheme | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: GovernmentSchemesState = {
  schemes: [],
  selectedScheme: null,
  status: "idle",
  error: null,
};

// Fetch Government Schemes-->by creating Async Thunk from json
export const fetchGovernmentSchemes = createAsyncThunk(
  "governmentSchemes/fetchGovernmentSchemes",
  async () => {
    const res = await fetch("/data/governmentSchemes.json");
    return (await res.json()) as Scheme[];
  }
);

const governmentSchemesSlice = createSlice({
  name: "governmentSchemes",
  initialState,
  reducers: {
    selectScheme: (state, action: PayloadAction<Scheme>) => {
      state.selectedScheme = action.payload;
    },
    clearSelectedScheme: (state) => {
      state.selectedScheme = null;
    },
  },
  // use load, suceed & failed for links
  extraReducers: (builder) => {
    builder
      .addCase(fetchGovernmentSchemes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchGovernmentSchemes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.schemes = action.payload;
      })
      .addCase(fetchGovernmentSchemes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Failed to load government schemes";
      });
  },
});

// dispatching this action to open govt link
export const { selectScheme, clearSelectedScheme } = governmentSchemesSlice.actions;

export default governmentSchemesSlice.reducer;
