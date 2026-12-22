import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { poppins } from "@/utils/font";

const AdmissionEnquiry = () => {
  return (
    <section
      className={`${poppins.className} relative overflow-hidden py-20 lg:py-24`}
    >
      <Image
        src="/assets/image/enquiry.jpg"
        alt="Admission Enquiry - Beersheba School Haldwani"
        fill
        unoptimized={true}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2D2047]/80" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <span className="mb-5 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
          Admissions Open • Session 2027-2028
        </span>
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Your Kids Deserve the{" "}
          <span className="text-[#FFD700]">Best Education</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          Take the first step toward a strong academic foundation and holistic
          growth at Beersheba Senior Secondary School, Haldwani.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/registeration"
            className="inline-flex items-center gap-2 rounded-full bg-[#E8524B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#d6433c]"
          >
            Admission Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://wa.me/918679774511"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#5CC971] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#4cb860]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </section>
  );
};

export default AdmissionEnquiry;
