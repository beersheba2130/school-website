import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  PhoneCall,
  Youtube,
} from "lucide-react";
import React from "react";
import ContactUsForm from "./contact-us-form";
import Link from "next/link";
import { poppins } from "@/utils/font";

const ContactUsCard = () => {
  return (
    <section
      className={`${poppins.className} bg-gradient-to-b from-[#FDFBFF] via-[#F9F6FF] to-[#FDFBFF] py-12 px-4 lg:py-16 lg:px-8`}
    >
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#EBE4F9] bg-white p-4 shadow-sm sm:p-6 lg:p-8 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="relative overflow-hidden rounded-2xl bg-[#3B2565] p-7 text-white lg:col-span-2 lg:p-10 flex flex-col justify-between">
          <div className="relative z-10">
            <span className="mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Contact Information
            </h2>
            <p className="mt-3 text-sm text-white/80">
              We are here for you. How can we help you?
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#E8524B]" />
                <div className="space-y-1 text-white/95">
                  <p>05946-223030</p>
                  <p>05946-222256</p>
                  <p>+91-8679774511</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E8524B]" />
                <a
                  href="mailto:beershebaschool_hld@rediffmail.com"
                  className="text-white/95 hover:text-[#FFD700] transition-colors break-all"
                >
                  beershebaschool_hld@rediffmail.com
                </a>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E8524B]" />
                <p className="leading-relaxed text-white/95">
                  Civil Lines, Nainital Road, Haldwani, Uttarakhand-263139
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 flex items-center gap-3">
            <Link
              href="https://www.instagram.com/beersheba_hld?igsh=NDB5eXVjNHFkYm8w"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#E8524B]"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="https://www.facebook.com/share/18KZyh6Tbz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#E8524B]"
            >
              <Facebook className="h-4 w-4" />
            </Link>
            <Link
              href="https://youtube.com/@beershebasr.sec.schoolhald5487?si=nd4T5fswYu1cUHUC"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#E8524B]"
            >
              <Youtube className="h-4 w-4" />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute bottom-20 right-20 h-24 w-24 rounded-full bg-white/10" />
        </div>

        <div className="lg:col-span-3">
          <ContactUsForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUsCard;
