import { poppins } from "@/utils/font";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopHeader = () => {
  return (
    <div className={`${poppins.className} bg-[#3B2565] text-white`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 text-xs sm:flex-row lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-start">
          <a
            href="mailto:beershebaschool_hld@rediffmail.com"
            className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-[#FFD700]"
          >
            <Mail className="h-3.5 w-3.5 text-[#E8524B]" />
            <span>beershebaschool_hld@rediffmail.com</span>
          </a>
          <a
            href="tel:+918679774511"
            className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-[#FFD700]"
          >
            <Phone className="h-3.5 w-3.5 text-[#E8524B]" />
            <span>05946-223030, +91-8679774511</span>
          </a>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="inline-flex items-center gap-1.5 text-white/90">
            <MapPin className="h-3.5 w-3.5 text-[#E8524B]" />
            Haldwani, Uttarakhand
          </span>
          <span className="text-white/30">|</span>
          <Link
            href="/registeration"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E8524B] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d6433c]"
          >
            Online Registration
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;