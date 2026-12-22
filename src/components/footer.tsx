import { poppins } from "@/utils/font";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className={`${poppins.className} bg-white border-t border-slate-100`}>
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/image/logo.jpg"
                alt="Beersheba School Haldwani"
                width={260}
                height={80}
                unoptimized={true}
                className="h-auto w-[230px] object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              Empowering students since 1977 with academic excellence,
              values-driven mentoring, and holistic development in Haldwani,
              Uttarakhand.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="https://www.instagram.com/beersheba_hld?igsh=NDB5eXVjNHFkYm8w"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1EEF8] text-[#3B2565] transition-colors hover:bg-[#3B2565] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.facebook.com/share/18KZyh6Tbz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1EEF8] text-[#3B2565] transition-colors hover:bg-[#3B2565] hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="https://youtube.com/@beershebasr.sec.schoolhald5487?si=nd4T5fswYu1cUHUC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1EEF8] text-[#3B2565] transition-colors hover:bg-[#3B2565] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#3B2565]">
              Links
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-[#3B2565]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/academics"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Academics
                </Link>
              </li>
              <li>
                <Link
                  href="/facility"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Facilities
                </Link>
              </li>
              <li>
                <Link
                  href="/toppers"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Toppers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#3B2565]">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-600">
              <li>
                <Link
                  href="/registeration"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link
                  href="/image-gallery"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/news-event"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link
                  href="/message"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Messages
                </Link>
              </li>
              <li>
                <Link
                  href="/disclosure"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/inclusive-learning"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  Inclusive Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="lg:col-span-4">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#3B2565]">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E55353]" />
                <span className="leading-relaxed">
                  Beersheba Senior Secondary School, Civil Lines, Nainital Road,
                  Haldwani, Uttarakhand.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E55353]" />
                <span>05946-223030, 05946-222256, +91-8679774511</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E55353]" />
                <a
                  href="mailto:beershebaschool_hld@rediffmail.com"
                  className="transition-colors hover:text-[#3B2565]"
                >
                  beershebaschool_hld@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#3B2565] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs sm:flex-row sm:text-sm">
          <p className="text-center font-medium text-white/95 sm:text-left">
            © {new Date().getFullYear()} Beersheba Senior Secondary School,
            Haldwani. All Rights Reserved.
          </p>
          <p className="text-white/90">
            Design &amp; Developed By{" "}
            <Link
              href="https://preettech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-[#FFD700]"
            >
              Preet Tech
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
