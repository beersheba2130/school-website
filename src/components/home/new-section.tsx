import Image from "next/image";
import Link from "next/link";
import React from "react";
import Heading2 from "../heading2";
import { poppins } from "@/utils/font";
import { ArrowRight, Phone } from "lucide-react";

const NewSection = () => {
  return (
    <section className="container mx-auto px-4 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="relative flex justify-center items-center order-2 lg:order-1">
        <div className="relative group max-w-[320px] sm:max-w-md">
          <Image
            src={"https://ap-south-1.graphassets.com/clwigbb9v06kb07pf9nw378cz/cm5t8ibgl1k0g07phyhos269s"}
            alt="Our Inclusive Learning Community"
            width={500}
            height={400}
            unoptimized={true}
            className="object-contain z-10 rounded-[2rem] shadow-xl w-full h-auto"
          />
          {/* Decorative Border */}
          <div className="absolute -top-4 -left-4 border-2 border-dashed border-[#3B2565]/30 rounded-[2.5rem] w-full h-full -z-10 bg-[#3B2565]/5"></div>
        </div>
      </div>

      <div className="text-center lg:text-left order-1 lg:order-2 space-y-5">
        <div className="space-y-1">
          <p className={`${poppins.className} text-xl lg:text-2xl font-black text-[#DB2F2F] uppercase tracking-tight`}>
            Embracing Every Voice
          </p>
          <Heading2 title="Our Inclusive Learning Community" className="text-3xl lg:text-4xl" />
        </div>

        <p className="text-gray-600 text-base lg:text-lg leading-relaxed font-medium">
          At Beersheba, we value every child&apos;s potential. Our dedicated program for
          deaf and hard-of-hearing students focuses on supportive communication,
          inclusive participation, and individualized attention so every learner can
          build confidence and thrive alongside their peers.
        </p>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
          <Link
            href="/inclusive-learning"
            className="inline-flex items-center gap-2 rounded-full bg-[#3B2565] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a1a4a]"
          >
            Program Details &amp; Support
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full border border-[#3B2565]/25 px-6 py-3 text-sm font-semibold text-[#3B2565] transition-colors hover:bg-[#3B2565]/5"
          >
            <Phone className="h-4 w-4" />
            Speak With Our Office
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewSection;
