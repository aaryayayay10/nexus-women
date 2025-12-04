"use client";
import { useDispatch, useSelector } from "react-redux";
import { setSearch, setSortBy, setViewMode } from "../features/women/womenSlice";
import { Grid, List } from "lucide-react";

export default function TopFilters() {
  const dispatch = useDispatch();
  const { search, sortBy, viewMode } = useSelector((state) => state.women);

  return (
    <div className="flex items-center gap-3">
      <input placeholder="Enter Location" className="w-[220px] h-[40px] rounded border px-3" />

      <input
        placeholder="Search name, skill, service, product"
        className="w-[420px] h-[40px] rounded border px-3"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <div className="flex items-center gap-2">
        <div className="flex items-center border rounded overflow-hidden">
          <button
            className={`w-[39px] h-[38px] flex items-center justify-center ${viewMode === "grid" ? "bg-[#FAECE7]" : "bg-white"}`}
            onClick={() => dispatch(setViewMode("grid"))}
          >
            <Grid size={16} className="text-[#D0440E]" />
          </button>
          <button
            className={`w-[39px] h-[38px] flex items-center justify-center ${viewMode === "list" ? "bg-[#FAECE7]" : "bg-white"}`}
            onClick={() => dispatch(setViewMode("list"))}
          >
            <List size={16} className="text-[#D0440E]" />
          </button>
        </div>
        <button
          className="w-[87px] h-[40px] border border-[#CFD0D1] bg-white rounded px-3 py-2 flex items-center justify-center"
          onClick={() => dispatch(setSortBy(sortBy === "experience" ? "none" : "experience"))}
        >
          Sort
        </button>
      </div>
    </div>
  );
}
