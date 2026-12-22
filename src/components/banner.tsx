import { poppins } from "@/utils/font";
import Image from "next/image";
import React from "react";

type props = {
  source: string;
  title: string;
  description: string;
};

const Banner = ({ source, title, description }: props) => {
  return (
    <section
      className={`${poppins.className} relative h-56 overflow-hidden bg-[#2D2047] text-white md:h-72`}
    >
      <Image
        src={source}
        fill
        alt={title}
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2D2047]/75 px-4 text-center">
        <span className="mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-xl text-sm font-medium text-white/85 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default Banner;
