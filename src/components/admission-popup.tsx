"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X, ArrowRight } from "lucide-react";
import { poppins } from "@/utils/font";
import { cn } from "@/lib/utils";

export interface AdmissionPopupData {
  id: string;
  title?: string | null;
  isActive?: boolean | null;
  buttonText?: string | null;
  buttonLink?: string | null;
  images: { url: string }[];
}

interface AdmissionPopupProps {
  popup: AdmissionPopupData | null;
}

const AdmissionPopup = ({ popup }: AdmissionPopupProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = popup?.images?.filter((img) => Boolean(img?.url)) || [];
  const hasMultiple = images.length > 1;

  const closePopup = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setShouldRender(false), 300);
  }, []);

  const nextSlide = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  const prevSlide = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  useEffect(() => {
    if (!popup || popup.isActive === false || images.length === 0) return;

    setShouldRender(true);
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [popup, images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closePopup, nextSlide, prevSlide]);

  if (!popup || images.length === 0 || !shouldRender) return null;

  return (
    <div
      className={cn(
        poppins.className,
        "fixed inset-0 z-[10000] flex items-center justify-center p-4 isolate"
      )}
      role="dialog"
      aria-modal="true"
      aria-label={popup.title || "Admission Open"}
    >
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 ease-out",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={closePopup}
      />

      {/* Modal Card */}
      <div
        className={cn(
          "relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl transition-all duration-300 ease-out",
          isOpen
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-95 translate-y-4 opacity-0"
        )}
      >
        {/* Top-right Close (X) Button */}
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#3B2565] shadow-md transition-all hover:bg-white hover:scale-105 active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Slideshow */}
        <div className="relative h-[400px] w-full bg-slate-100 sm:h-[580px] lg:h-[640px] max-h-[75vh]">
          <Image
            src={images[currentIndex].url}
            alt={popup.title ? `${popup.title} - Slide ${currentIndex + 1}` : `Admission Slide ${currentIndex + 1}`}
            fill
            unoptimized
            priority
            className="object-contain bg-slate-50"
            sizes="(max-width: 768px) 100vw, 896px"
          />

          {/* Slide Navigation Arrows */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3B2565] shadow-md transition-all hover:bg-[#3B2565] hover:text-white active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3B2565] shadow-md transition-all hover:bg-[#3B2565] hover:text-white active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Counter Badge */}
              <span className="absolute bottom-3 right-3 z-20 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                {currentIndex + 1} / {images.length}
              </span>

              {/* Dot Indicators */}
              <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      idx === currentIndex
                        ? "w-5 bg-[#FFD700]"
                        : "w-2 bg-white/70 hover:bg-white"
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col items-center justify-between gap-4 bg-white px-6 py-5 sm:flex-row sm:px-7">
          <div className="text-center sm:text-left">
            {popup.title && (
              <h2 className="text-lg font-extrabold text-[#3B2565] sm:text-xl">
                {popup.title}
              </h2>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href={popup.buttonLink || "/registeration"}
              onClick={closePopup}
              className="inline-flex items-center gap-2 rounded-full bg-[#E8524B] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#d6433c] active:scale-95"
            >
              {popup.buttonText || "Admission Now"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={closePopup}
              className="rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-[#3B2565] transition-colors hover:bg-slate-200 active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionPopup;
