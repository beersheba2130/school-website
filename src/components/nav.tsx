"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/message", label: "Message" },
  { href: "/academics", label: "Academic" },
  { href: "/facility", label: "Facility" },
  { href: "/image-gallery", label: "Photo Gallery" },
  { href: "/video-gallery", label: "Video Gallery" },
  { href: "/transfer-certificate", label: "TC Verify" },
];

const Nav = () => {
  const path = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      <ul className="flex items-center gap-1 xl:gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = path === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "inline-block whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors",
                  isActive
                    ? "bg-[#FDECEC] text-[#E8524B]"
                    : "text-[#3B2565] hover:bg-slate-50 hover:text-[#E8524B]"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/registeration"
        className="ml-2 inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#3B2565] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#2a1a4a]"
      >
        Register
      </Link>
    </nav>
  );
};

export default Nav;
