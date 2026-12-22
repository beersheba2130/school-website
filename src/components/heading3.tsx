import { poppins } from "@/utils/font";
import React from "react";

const Heading3 = ({ title, className }: { title: string; className?: string }) => {
  return (
    <div className={`relative flex flex-col items-center gap-3 ${className || ""}`}>
      <h2
        className={`${poppins.className} font-extrabold text-[#3B2565] text-3xl md:text-4xl tracking-tight text-center`}
      >
        {title}
      </h2>
      <div className="w-12 h-1 bg-[#E8524B] rounded-full"></div>
    </div>
  );
};

export default Heading3;
