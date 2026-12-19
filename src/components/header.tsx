import { poppins } from "@/utils/font";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MobileNav from "./mobile-nav";
import Nav from "./nav";

const Header = () => {
  return (
    <header className={`${poppins.className} bg-white border-b border-slate-100`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 lg:px-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/assets/image/logo.jpg"
            alt="Beersheba School Haldwani"
            width={260}
            height={70}
            unoptimized={true}
            className="h-auto w-[190px] sm:w-[225px] object-contain"
          />
        </Link>

        <MobileNav />

        <Nav />
      </div>
    </header>
  );
};

export default Header;
