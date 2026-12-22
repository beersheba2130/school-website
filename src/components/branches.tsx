import React from "react";
import Image from "next/image";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const BRANCHES = [
  { name: "Beersheba Sr. Sec. School", loc: "Haldwani", href: "https://www.beershebaschool.in/", img: "/assets/image/haldwani-1.png" },
  { name: "Beersheba Sr. Sec. School", loc: "Almora", href: "https://www.beershebaalmora.in/", img: "/assets/image/haldwani-1.png" },
  { name: "NNDM Beershiva School", loc: "Ranikhet", href: "https://www.beershiva.in/", img: "/assets/image/beershiba-school-2.jpg" },
  { name: "Beershiva School", loc: "Chaukhutia", href: "https://www.beershivachaukhutia.in/", img: "/assets/image/beershiba-school-2.jpg" },
];

const Branches = () => {
  return (
    <section
      className={`${poppins.className} bg-gradient-to-b from-[#EDE6FA] to-[#E2D8F6] py-16 lg:py-24`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
          <h2 className="text-3xl font-extrabold tracking-tight text-[#3B2565] sm:text-4xl">
            Our Branches
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Part of the Beersheba &amp; Beershiva family of schools across Uttarakhand.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((branch, i) => (
            <Link
              key={i}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col items-center justify-between rounded-2xl border border-white/80 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex flex-col items-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#EBE4F9] bg-[#FDFBFF] p-3">
                  <Image
                    src={branch.img}
                    alt={branch.loc}
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h5 className="text-base font-bold leading-snug text-[#3B2565]">
                  {branch.name}
                </h5>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#F5F1FC] px-3 py-1 text-xs font-semibold text-[#3B2565]">
                  <MapPin className="h-3.5 w-3.5 text-[#E8524B]" />
                  {branch.loc}
                </span>
              </div>

              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E8524B] transition-colors group-hover:underline">
                Visit Campus
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
