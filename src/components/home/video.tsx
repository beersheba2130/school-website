import VideoCard from "./video-card";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { ArrowRight, Award, BookOpen, Sparkles } from "lucide-react";
import { poppins } from "@/utils/font";

type FeaturedItem = {
  id: string;
  newsHeading: string;
  newsImage: { url: string };
};

const Video = ({ featured }: { featured: FeaturedItem[] }) => {
  const legacyYears = new Date().getFullYear() - 1977;

  return (
    <section
      className={`${poppins.className} relative bg-gradient-to-b from-[#FDFBFF] via-[#F9F6FF] to-[#FDFBFF] py-14 lg:py-20`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="space-y-6 text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EBE4F9] bg-[#F3EEFC] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#3B2565]">
              <Sparkles className="h-3.5 w-3.5 text-[#E8524B]" />
              <span>Est. 1977 • Haldwani, Uttarakhand</span>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#3B2565] sm:text-4xl lg:text-5xl">
                Leading School{" "}
                <span className="text-[#E8524B]">in City</span> Since 1977
              </h2>
              <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#E8524B] lg:mx-0" />
            </div>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0">
              Empowering Minds, Inspiring Futures: Since 1977, Beersheba School
              in Haldwani has been a beacon of educational excellence. With a
              rich legacy spanning over four decades, we shape tomorrow&apos;s
              leaders through academic rigor and holistic development.
            </p>

            {/* 3 Mini Stat Cards */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl border border-[#EBE4F9] bg-white p-3.5 text-center shadow-sm lg:text-left">
                <p className="text-xl font-extrabold text-[#3B2565] sm:text-2xl">
                  {legacyYears}+
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Years of Legacy
                </p>
              </div>
              <div className="rounded-xl border border-[#EBE4F9] bg-white p-3.5 text-center shadow-sm lg:text-left">
                <div className="flex items-center justify-center gap-1.5 lg:justify-start">
                  <BookOpen className="h-4 w-4 text-[#E8524B]" />
                  <p className="text-lg font-extrabold text-[#3B2565] sm:text-xl">
                    CBSE
                  </p>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Affiliated Curriculum
                </p>
              </div>
              <div className="rounded-xl border border-[#EBE4F9] bg-white p-3.5 text-center shadow-sm lg:text-left">
                <div className="flex items-center justify-center gap-1.5 lg:justify-start">
                  <Award className="h-4 w-4 text-[#E8524B]" />
                  <p className="text-lg font-extrabold text-[#3B2565] sm:text-xl">
                    K–XII
                  </p>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Holistic Focus
                </p>
              </div>
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap items-center justify-center gap-5 pt-2 lg:justify-start">
              <Link
                href="/news-event"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B2565] px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#2a1a4a]"
              >
                Explore Highlights
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B2565] transition-colors hover:text-[#E8524B]"
              >
                Discover Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Column - Campus Highlights Carousel */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md rounded-3xl border border-[#EBE4F9] bg-white p-5 shadow-lg lg:mr-0 lg:max-w-lg">
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent>
                  {featured.length > 0 ? (
                    featured.map((item, index) => (
                      <CarouselItem key={item.id}>
                        <div className="space-y-4">
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-50">
                            <Image
                              src={item.newsImage.url}
                              alt={`Featured news: ${item.newsHeading}`}
                              fill
                              priority={index === 0}
                              className="object-contain p-2 transition-transform duration-500 hover:scale-105"
                            />
                          </div>
                          <div>
                            <Link href={`/news-event/${item.id}`}>
                              <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#3B2565] transition-colors hover:text-[#E8524B]">
                                {item.newsHeading}
                              </h3>
                            </Link>
                            <Link
                              href={`/news-event/${item.id}`}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E8524B] hover:underline"
                            >
                              More Details
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </CarouselItem>
                    ))
                  ) : (
                    <CarouselItem>
                      <div className="flex h-64 items-center justify-center rounded-2xl bg-slate-50 text-sm italic text-slate-400">
                        Discover our highlights
                      </div>
                    </CarouselItem>
                  )}
                </CarouselContent>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Campus Highlights
                  </span>
                  <div className="flex items-center gap-2">
                    <CarouselPrevious className="static h-9 w-9 translate-x-0 translate-y-0 border-[#EBE4F9] bg-white text-[#3B2565] hover:bg-[#3B2565] hover:text-white" />
                    <CarouselNext className="static h-9 w-9 translate-x-0 translate-y-0 border-[#EBE4F9] bg-white text-[#3B2565] hover:bg-[#3B2565] hover:text-white" />
                  </div>
                </div>
              </Carousel>
            </div>
          </div>
        </div>

        {/* 4-Card Feature Row */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          <VideoCard
            title="Modern Campus"
            desc="Innovative learning spaces designed for academic growth."
            source="/assets/image/icon cool-icon-l19.svg"
            link="/image-gallery/cm5mnfbsx02mx07o1cneh7g2p"
          />
          <VideoCard
            title="Dedicated Faculty"
            desc="Educators guiding students through academics and character building."
            source="/assets/image/icon cool-icon-l22.svg"
            link="/message"
          />
          <VideoCard
            title="Rich Library"
            desc="Extensive resources and digital learning tools."
            source="/assets/image/icon cool-icon-l25.svg"
            link="/image-gallery/cm5moi6bh037107o75b1f654h"
          />
          <VideoCard
            title="Digital & STEM"
            desc="Computer lab and hands-on Robotics & STEM sessions supporting practical learning."
            source="/assets/image/icon cool-icon-l28.svg"
            link="/facility"
          />
        </div>
      </div>
    </section>
  );
};

export default Video;
