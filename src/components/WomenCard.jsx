"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EnquiryModal from "./EnquiryModal";
import PhoneRequestModal from "./PhoneRequestModal";

export default function WomenCard({ item, variant = "light", viewMode = "grid" }) {
  const isDark = variant === "dark";
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const router = useRouter();

  const handleCardClick = (e) => {
    if (e.target.tagName === 'BUTTON') return;
    router.push(`/women-empowerment/${item.id}`);
  };

  return (
    <>
      {viewMode === "list" ? (
        <article
          onClick={handleCardClick}
          className="relative flex rounded-[8px] border overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
          style={{
            width: "100%",
            height: "194px",
            background: isDark ? "#234956" : "#FFFFFF",
            border: "1px solid #CFD0D1",
            color: isDark ? "#FFFFFF" : "#36393A",
          }}
        >
          <div
            className="absolute top-[12px] right-[12px] flex items-center gap-2 rounded-[4px] text-[14px] px-2 py-1"
            style={{ background: "#FAECE7", color: "#D0440E" }}
          >
            <span>{item.rating ?? "4.2"}</span>
            <span>★</span>
          </div>

          <div className="w-[160px] h-full p-4 flex flex-col justify-center">
            <div
              className="text-[14px] font-normal px-2 py-1 rounded-[4px] text-center"
              style={{ background: "#FAECE7", color: "#D0440E" }}
            >
              {item.category}
            </div>
            <div className="w-[120px] h-[120px] bg-gray-200 rounded-md mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between p-4 pt-3">
            <div>
              <h3
                className="text-[18px] font-semibold leading-[140%] mt-[2px]"
                style={{ color: isDark ? "#FFFFFF" : "#36393A" }}
              >
                {item.name}
              </h3>

              <p className="text-[14px] mt-[2px]" style={{ color: isDark ? "#FFFFFF" : "#36393A" }}>
                {item.subtitle}
              </p>

              {item.description && (
                <p
                  className="text-[14px] italic mt-[6px]"
                  style={{ color: isDark ? "#FFFFFF" : "#36393A" }}
                >
                  {item.description}
                </p>
              )}

              <p className="text-[13px] mt-[6px]" style={{ color: isDark ? "#FFFFFF" : "#5A5E60" }}>
                {item.location}
              </p>
            </div>

            <div className="flex items-center justify-between mt-[10px]">
              <div className="flex gap-3">
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoneModalOpen(true);
                  }}
                  className="rounded-[4px] text-[14px] font-medium hover:opacity-80 transition-opacity"
                  style={{
                    width: "175px",
                    height: "40px",
                    border: "1px solid #D0440E",
                    color: isDark ? "#FFFFFF" : "#D0440E",
                    background: isDark ? "transparent" : "#FFFFFF",
                    padding: "10px 20px",
                  }}
                >
                  Request phone number
                </button>

               
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEnquiryModalOpen(true);
                  }}
                  className="rounded-[4px] text-[14px] font-medium text-white hover:opacity-90 transition-opacity"
                  style={{
                    width: "160px",
                    height: "40px",
                    background: "#D9693E",
                    padding: "10px 20px",
                  }}
                >
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </article>
      ) : (
        <article
          onClick={handleCardClick}
          className="relative flex rounded-[8px] border overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
          style={{
            width: "537px",
            height: "194px",
            background: isDark ? "#234956" : "#FFFFFF",
            border: "1px solid #CFD0D1",
            color: isDark ? "#FFFFFF" : "#36393A",
          }}
        >
         
          <div
            className="absolute top-[12px] right-[12px] flex items-center gap-2 rounded-[4px] text-[14px] px-2 py-1"
            style={{ background: "#FAECE7", color: "#D0440E" }}
          >
            <span>{item.rating ?? "4.2"}</span>
            <span>★</span>
          </div>

         
          <div className="w-[160px] h-full p-4 flex flex-col justify-center">
            <div
              className="text-[14px] font-normal px-2 py-1 rounded-[4px] text-center"
              style={{ background: "#FAECE7", color: "#D0440E" }}
            >
              {item.category}
            </div>
            <div className="w-[120px] h-[120px] bg-gray-200 rounded-md mt-2" />
          </div>

        
          <div className="flex-1 flex flex-col justify-between p-4 pt-3">
            <div>
              <h3
                className="text-[18px] font-semibold leading-[140%] mt-[2px]"
                style={{ color: isDark ? "#FFFFFF" : "#36393A" }}
              >
                {item.name}
              </h3>

              <p className="text-[14px] mt-[2px]" style={{ color: isDark ? "#FFFFFF" : "#36393A" }}>
                {item.subtitle}
              </p>

              {item.description && (
                <p
                  className="text-[14px] italic mt-[6px]"
                  style={{ color: isDark ? "#FFFFFF" : "#36393A" }}
                >
                  {item.description}
                </p>
              )}

              <p className="text-[13px] mt-[6px]" style={{ color: isDark ? "#FFFFFF" : "#5A5E60" }}>
                {item.location}
              </p>
            </div>

          
            <div className="flex items-center justify-between mt-[10px]">
              <div className="flex gap-3">
               
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoneModalOpen(true);
                  }}
                  className="rounded-[4px] text-[14px] font-medium hover:opacity-80 transition-opacity"
                  style={{
                    width: "175px",
                    height: "40px",
                    border: "1px solid #D0440E",
                    color: isDark ? "#FFFFFF" : "#D0440E",
                    background: isDark ? "transparent" : "#FFFFFF",
                    padding: "10px 20px",
                  }}
                >
                  Request phone number
                </button>

              
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEnquiryModalOpen(true);
                  }}
                  className="rounded-[4px] text-[14px] font-medium text-white hover:opacity-90 transition-opacity"
                  style={{
                    width: "160px",
                    height: "40px",
                    background: "#D9693E",
                    padding: "10px 20px",
                  }}
                >
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </article>
      )}

      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        professionalId={item.id}
        professionalName={item.name}
      />
      <PhoneRequestModal
        isOpen={phoneModalOpen}
        onClose={() => setPhoneModalOpen(false)}
        professionalId={item.id}
        professionalName={item.name}
      />
    </>
  );
}
