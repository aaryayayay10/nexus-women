import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Professional {
  id: number;
  name: string;
  category: string;
  experience?: number;
  image?: string;
  location?: string;
}

export interface BusinessWoman {
  id: number;
  name: string;
  business: string;
  category?: string;
  image?: string;
}

export interface WomenState {
  professionals: Professional[];
  business: BusinessWoman[];
  filteredList: Professional[];
  filter: string;
  filterCategory: string;
  search: string;
  sort: string;
  sortBy: string;
  viewMode: "grid" | "list";
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: WomenState = {
  professionals: [],
  business: [],
  filteredList: [],
  filter: "all",
  filterCategory: "all",
  search: "",
  sort: "none",
  sortBy: "none",
  viewMode: "grid",
  status: "idle",
  error: null,
};

// Fetch Professionals
export const fetchProfessionals = createAsyncThunk(
  "women/fetchProfessionals",
  async () => {
    const res = await fetch("/data/professionals.json");
    return (await res.json()) as Professional[];
  }
);

// Fetch Business Women
export const fetchBusiness = createAsyncThunk(
  "women/fetchBusiness",
  async () => {
    const res = await fetch("/business.json");
    return (await res.json()) as BusinessWoman[];
  }
);


const womenSlice = createSlice({
  name: "women",
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<string>) => {
      state.filter = action.payload;
    },

    setFilterCategory: (state, action: PayloadAction<string>) => {
      state.filterCategory = action.payload;
      womenSlice.caseReducers.applyFilters(state);
    },

    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      womenSlice.caseReducers.applyFilters(state);
    },

    setSort: (state, action: PayloadAction<string>) => {
      state.sort = action.payload;
    },

    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
      womenSlice.caseReducers.applyFilters(state);
    },

    setViewMode: (state, action: PayloadAction<"grid" | "list">) => {
      state.viewMode = action.payload;
    },

    applyFilters: (state) => {
      let data = [...state.professionals];

      // Search
      if (state.search.trim() !== "") {
        data = data.filter((item) =>
          item.name.toLowerCase().includes(state.search.toLowerCase())
        );
      }

      // Category filter
      if (state.filterCategory !== "all") {
        data = data.filter((item) => item.category === state.filterCategory);
      }

      // Sorting
      if (state.sortBy === "experience") {
        data = data.sort(
          (a, b) => (b.experience || 0) - (a.experience || 0)
        );
      }

      state.filteredList = data;
    },
  },

  extraReducers: (builder) => {
    builder
      // Professionals
      .addCase(fetchProfessionals.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProfessionals.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.professionals = action.payload;
        state.filteredList = action.payload; // default
      })
      .addCase(fetchProfessionals.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Failed to load professionals";
      })

      // Business Women
      .addCase(fetchBusiness.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchBusiness.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.business = action.payload;
      })
      .addCase(fetchBusiness.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Failed to load business data";
      });
  },
});


export const {
  setFilter,
  setFilterCategory,
  setSearch,
  setSort,
  setSortBy,
  setViewMode,
  applyFilters
} = womenSlice.actions;

export default womenSlice.reducer;
