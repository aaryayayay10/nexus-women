"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";

import {
  fetchProfessionals,
  setFilter,
  setSearch,
  setSort,
} from "@/features/women/womenSlice";

import WomenCard from "@/components/WomenCard";

interface Professional {
  id: number;
  name: string;
  role: string;
  experience: number;
  category?: string;
  image: string;
  description?: string;
}

export default function ProfessionalsPage() {
  const dispatch = useAppDispatch();

  const { professionals, filter, search, sort, status, error } = useAppSelector(
    (state) => state.women
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProfessionals());
    }
  }, [status, dispatch]);

  let data: Professional[] = professionals as Professional[];

  if (search.trim()) {
    data = data.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (filter !== "all") {
    data = data.filter((p) => p.role === filter);
  }

  if (sort === "experience") {
    data = [...data].sort((a, b) => b.experience - a.experience);
  }


  if (status === "loading") {
    return <div className="p-6">Loading professionals...</div>;
  }

  if (status === "failed") {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-6">
      <div className="flex flex-wrap gap-3 items-center">
        <input
          className="border px-3 py-2 rounded-lg w-full md:w-80"
          placeholder="Search Professionals..."
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        <select
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => dispatch(setFilter(e.target.value))}
        >
          <option value="all">All Roles</option>
          <option value="Software Engineer">Software Engineer</option>
          <option value="Graphic Designer">Graphic Designer</option>
        </select>

        <select
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => dispatch(setSort(e.target.value))}
        >
          <option value="none">Sort</option>
          <option value="experience">Highest Experience</option>
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {data.map((item) => (
          <WomenCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
