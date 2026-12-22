import Image from "next/image";
import React from "react";
import Link from "next/link";
import { getOptimizedImage } from "@/utils/image-optimization";
import { poppins } from "@/utils/font";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const Gallery = ({
  image,
}: {
  image: {
    url: string;
  }[];
}) => {
  if (!image || image.length === 0) return null;

  return (
    <section className={`${poppins.className} bg-white py-16 lg:py-24`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 text-center lg:mb-12">
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
          <h2 className="text-3xl font-extrabold tracking-tight text-[#3B2565] sm:text-4xl">
            Gallery
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
            A glimpse into the vibrant campus life and memorable moments at
            Beersheba School.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {image?.slice(0, 6).map((uri, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-sm"
            >
              <Image
                src={getOptimizedImage(uri.url, {
                  width: 800,
                  height: 600,
                  fit: "crop",
                })}
                alt="Beersheba School Haldwani Campus Gallery"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                unoptimized
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/image-gallery"
            className="inline-flex items-center gap-2 rounded-full bg-[#3B2565] px-8 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#2a1a4a]"
          >
            View Full Gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
