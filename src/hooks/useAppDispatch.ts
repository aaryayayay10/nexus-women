// src/hooks/useAppDispatch.ts
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/lib/store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export default useAppDispatch;
