"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchGovernmentSchemes, selectScheme, Scheme } from "@/features/GovernmentSchemes/governmentSchemesSlice";
import { RootState, AppDispatch } from "@/lib/store";

export default function GovernmentSchemes() {
  const dispatch = useDispatch<AppDispatch>();
  const { schemes, status, error } = useSelector((state: RootState) => state.governmentSchemes);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchGovernmentSchemes());
    }
  }, [status, dispatch]);

  const handleSchemeClick = (scheme: Scheme) => {
    dispatch(selectScheme(scheme));
    window.open(scheme.link, "_blank");
  };

  if (status === "loading") {
    return <div>Loading schemes...</div>;
  }

  if (status === "failed") {
    return <div>Error: {error}</div>;
  }

  return (
    <section className="bg-gray-100 py-16 pl-10 pr-0">
      <div className="max-w-none">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-2xl font-semibold leading-[120%] tracking-[-2%] text-[#404040] font-[family-name:var(--font-noto-sans)]">
            Popular Government Schemes for Women
          </h2>
          <a
            href="#"
            className="text-red-500 hover:text-red-600 font-medium flex items-center gap-2 transition-colors"
          >
            View All
            <span>→</span>
          </a>
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-min">
            {schemes.map((scheme) => (
              <div
                key={scheme.id}
                onClick={() => handleSchemeClick(scheme)}
                className={`${scheme.color} rounded-2xl p-6 min-w-64 h-40 flex flex-col justify-between cursor-pointer hover-lift shadow-lg`}
              >
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl font-bold text-slate-900">
                  {scheme.icon}
                </div>

                <div>
                  <p className="text-white font-bold text-sm leading-tight font-[family-name:var(--font-noto-sans)]">
                    {scheme.name}
                  </p>
                  <p className="text-white/90 text-xs font-medium mt-1 font-[family-name:var(--font-noto-sans)]">
                    {scheme.abbreviation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
