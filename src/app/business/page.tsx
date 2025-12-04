"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import TopFilters from "@/components/TopFilters";
import WomenCard from "@/components/WomenCard";

import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import { fetchBusiness } from "@/features/women/womenSlice";
import type { RootState } from "@/lib/store";

export default function BusinessPage() {
  const dispatch = useAppDispatch();
  const { business, viewMode, status } = useAppSelector((state: RootState) => state.women);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBusiness());
    }
  }, [status, dispatch]);

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-40 pb-8 px-8 bg-gradient-to-b from-[#F4F5F5] to-[#E8ECEC]">
        <div className="max-w-[1400px] mx-auto">
              <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold">
              Showing {business.length} results
            </h2>
            <TopFilters />
          </div>

          <div className="flex gap-8">
     
            <Sidebar />
            <main className="flex-1">
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                    : "flex flex-col gap-4"
                }
              >
                {business.map((item, index) => {
                  const pattern = ["light", "dark", "dark", "light"];
                  const variant = pattern[index % pattern.length];

                  return (
                    <WomenCard
                      key={item.id}
                      item={item}
                      variant={variant}
                      viewMode={viewMode}
                    />
                  );
                })}
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
