// src/lib/store.ts
import { configureStore } from "@reduxjs/toolkit";
import womenReducer from "@/features/women/womenSlice";
import taskReducer from "@/features/Task/taskSlice";
import themeReducer from "@/features/Theme/themeSlice";
import wishlistReducer from "@/features/Wishlist/wishlistSlice";
import sportsReducer from "@/features/Sports/sportsSlice";
import bookingReducer from "@/features/Bookings/bookingSlice";
import enquiryReducer from "@/features/Enquiry/enquirySlice";
import phoneRequestReducer from "@/features/PhoneRequest/phoneRequestSlice";
import governmentSchemesReducer from "@/features/GovernmentSchemes/governmentSchemesSlice";
import cartReducer from "@/features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    women: womenReducer,
    task: taskReducer,
    theme: themeReducer,
    wishlist: wishlistReducer,
    sports: sportsReducer,
    bookings: bookingReducer,
    enquiry: enquiryReducer,
    phoneRequest: phoneRequestReducer,
    governmentSchemes: governmentSchemesReducer,
    cart: cartReducer,
},
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
