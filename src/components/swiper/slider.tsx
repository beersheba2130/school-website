"use client";

import React, { useState } from "react";
import { poppins } from "@/utils/font";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";

const HERO_TABS = [
  {
    label: "You Learn | We Educate",
    description:
      "Empowering students with knowledge, values, and skills for a brighter future.",
  },
  {
    label: "You Evolve | We Adapt",
    description:
      "Cultivating adaptability and resilience to thrive in a changing world.",
  },
  {
    label: "You Grow | We Build",
    description:
      "Fostering holistic development to build confident, well-rounded individuals.",
  },
];

const Slider = ({
  source,
}: {
  source: {
    homeVideoBanner: {
      url: string;
      mimeType?: string;
      title?: string;
      description?: string;
      buttonText?: string;
      buttonLink?: string;
    }[];
  };
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const banners = source?.homeVideoBanner || [];

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (banners.length === 0) {
    return (
      <div className="flex h-80 w-full items-center justify-center bg-[#3B2565] text-white lg:h-96">
        <p className="text-xl font-bold">Welcome to Beersheba School</p>
      </div>
    );
  }

  // If there's more than 1 banner, slide between them; otherwise reuse the first banner while switching tab copy
  const activeSlideIndex = banners.length > 1 ? currentIndex % banners.length : 0;

  return (
    <div className={`${poppins.className} w-full`}>
      {/* Hero Banner */}
      <div className="relative w-full overflow-hidden bg-[#2D2047]">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeSlideIndex * 100}%)` }}
        >
          {banners.map((banner, index) => {
            const isVideo =
              banner.mimeType?.startsWith("video/") ||
              banner.url?.endsWith(".mp4") ||
              banner.url?.endsWith(".webm") ||
              banner.url?.endsWith(".ogg");

            return (
              <div
                key={index}
                className="relative h-[460px] min-w-full lg:h-[580px]"
              >
                {isVideo ? (
                  <video
                    src={banner.url}
                    width={1920}
                    height={1080}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={banner.url || "/assets/image/placeholder.jpg"}
                    alt={banner.title || "Beersheba Senior Secondary School"}
                    width={1920}
                    height={1080}
                    priority={index === 0}
                    className="h-full w-full object-cover"
                  />
                )}

                {/* Soft Purple Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2D2047]/70 px-4 text-center text-white">
                  {/* Top Badge */}
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm sm:text-[11px]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#E8524B]" />
                    <span>CBSE Affiliated • Est. 1977 • Haldwani</span>
                  </div>

                  {/* Eyebrow */}
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/90 sm:text-sm">
                    Welcome To
                  </p>

                  {/* Main Heading */}
                  <h1 className="max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {banner.title || (
                      <>
                        Beersheba Senior Secondary
                        <br className="hidden sm:block" /> School
                      </>
                    )}
                  </h1>

                  {/* City Label */}
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.35em] text-[#E8524B] sm:text-base">
                    Haldwani
                  </p>

                  {/* Subtitle */}
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                    {banner.description ||
                      HERO_TABS[currentIndex]?.description ||
                      HERO_TABS[0].description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <Link
                      href={banner.buttonLink || "/registeration"}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E8524B] px-7 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#d6433c]"
                    >
                      {banner.buttonText || "Join Our School"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/about"
                      className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      Learn About Us
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 3-Tab Strip */}
      <div className="grid grid-cols-1 gap-1 bg-white pt-1 sm:grid-cols-3">
        {HERO_TABS.map((tab, idx) => {
          const isActive = currentIndex === idx;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => goToSlide(idx)}
              className={`relative px-4 py-4 text-center text-sm font-bold tracking-wide text-white transition-colors ${
                isActive
                  ? "bg-[#3B2565]"
                  : "bg-[#E8524B] hover:bg-[#d6433c]"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-1/2 hidden -translate-x-1/2 border-x-[10px] border-b-[14px] border-x-transparent border-b-white sm:block"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Slider;
