import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  badge: string;
  image: string;
  category: string;
}

export interface Instructor {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  image: string;
  location: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Booking {
  instructorId: number;
  date: string;
  time: string;
  category: string;
}

export interface SportsState {
  activeCategory: string;
  searchTerm: string;
  cart: CartItem[];
  instructors: Instructor[];
  bookings: Booking[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: SportsState = {
  activeCategory: "Yoga",
  searchTerm: "",
  cart: [],
  instructors: [],
  bookings: [],
  status: "idle",
  error: null,
};

// MOCK INSTRUCTORS (Simulated backend)
const mockInstructors: Instructor[] = [
  {
    id: 1,
    name: "Priya Sharma",
    specialty: "Yoga",
    experience: 8,
    rating: 4.9,
    image: "/images/instructor1.jpg",
    location: "Delhi Center",
  },
  {
    id: 2,
    name: "Anjali Gupta",
    specialty: "Zumba",
    experience: 6,
    rating: 4.8,
    image: "/images/instructor2.jpg",
    location: "Mumbai Center",
  },
  {
    id: 3,
    name: "Kavita Singh",
    specialty: "Nutrition",
    experience: 10,
    rating: 4.9,
    image: "/images/instructor3.jpg",
    location: "Online",
  },
];

// Async thunk → Fetch instructors
export const fetchInstructors = createAsyncThunk(
  "sports/fetchInstructors",
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockInstructors;
  }
);

const sportsSlice = createSlice({
  name: "sports",
  initialState,
  reducers: {
    setActiveCategory: (state, action: PayloadAction<string>) => {
      state.activeCategory = action.payload;
    },

    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },

    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    updateCartQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.cart.find((i) => i.id === action.payload.id);

      if (item) {
        item.quantity = action.payload.quantity;

        if (item.quantity <= 0) {
          state.cart = state.cart.filter((i) => i.id !== action.payload.id);
        }
      }
    },

    clearCart: (state) => {
      state.cart = [];
    },

    bookInstructor: (state, action: PayloadAction<Booking>) => {
      state.bookings.push(action.payload);
    },

    cancelBooking: (state, action: PayloadAction<number>) => {
      state.bookings = state.bookings.filter(
        (b) => b.instructorId !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchInstructors.pending, (state) => {
        state.status = "loading";
      })

      .addCase(fetchInstructors.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.instructors = action.payload;
      })

      .addCase(fetchInstructors.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch instructors";
      });
  },
});

export const {
  setActiveCategory,
  setSearchTerm,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  bookInstructor,
  cancelBooking,
} = sportsSlice.actions;

export default sportsSlice.reducer;
