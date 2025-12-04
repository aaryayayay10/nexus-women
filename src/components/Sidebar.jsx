"use client";
import { useDispatch } from "react-redux";
import { setFilterCategory } from "../features/women/womenSlice";

export default function Sidebar() {
  const dispatch = useDispatch();
  const categories = ["all", "Design", "Tech", "Marketing", "Health"];

  return (
    <aside className="w-[240px]">
      <div
        className="rounded-[16px] p-6 text-white"
        style={{
          background: "linear-gradient(180deg,#234956 0%, rgba(35,73,86,0.85) 100%)",
          height: "546px",
        }}
      >
        <h3 className="text-lg font-semibold mb-4">Category</h3>
        <ul className="space-y-2 text-sm">
          {categories.map((c) => (
            <li
              key={c}
              onClick={() => dispatch(setFilterCategory(c))}
              className="cursor-pointer px-2 py-1 rounded hover:bg-white/10"
            >
              {c === "all" ? "Show all products" : c}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <h4 className="text-sm font-semibold mb-3">Filter tags</h4>
          <div className="flex flex-col gap-2">
            <button className="text-sm bg-white/10 rounded px-3 py-1 text-white text-left">Women Owned +</button>
            <button className="text-sm bg-white/10 rounded px-3 py-1 text-white text-left">Popular this week +</button>
            <button className="text-sm bg-white/10 rounded px-3 py-1 text-white text-left">Top rated +</button>
            <button className="text-sm bg-white/10 rounded px-3 py-1 text-white text-left">Near you +</button>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-semibold mb-3">Availability</h4>
          <div className="flex gap-2">
            <button className="bg-transparent border border-white/30 rounded px-2 py-1">Online</button>
            <button className="bg-transparent border border-white/30 rounded px-2 py-1">Offline</button>
            <button className="bg-transparent border border-white/30 rounded px-2 py-1">Hybrid</button>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-semibold mb-3">Rating</h4>
          <div className="flex gap-2">
            <button className="bg-transparent border border-white/30 rounded px-2 py-1">4 ★+</button>
            <button className="bg-transparent border border-white/30 rounded px-2 py-1">3 ★+</button>
          </div>
        </div>
      </div>
    </aside>
  );
}
