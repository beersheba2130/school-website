import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
import { getOptimizedImage } from "@/utils/image-optimization";
import { poppins } from "@/utils/font";
import { ArrowRight } from "lucide-react";

type EventsProps = {
  blogs: Blog[];
  events: SchoolEvent[];
};

const Events = ({ blogs, events }: EventsProps) => {
  return (
    <section
      className={`${poppins.className} bg-gradient-to-b from-[#EDE6FA] to-[#E2D8F6] py-16 lg:py-24`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column - News & Events Carousel */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#3B2565] sm:text-3xl">
                News &amp; Events
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#3B2565] transition-colors hover:text-[#E8524B]"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-4">
                {blogs.map((blog) => (
                  <CarouselItem
                    className="pl-4 basis-full sm:basis-1/2"
                    key={blog?.id}
                  >
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm transition-shadow hover:shadow-lg">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                        <Image
                          src={getOptimizedImage(blog?.mainImage?.url, {
                            width: 800,
                            height: 500,
                            fit: "max",
                          })}
                          alt={blog?.title}
                          fill
                          className="object-contain bg-slate-50 transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <Link href={`/blog/${blog?.slug}`}>
                            <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#3B2565] transition-colors group-hover:text-[#E8524B]">
                              {blog?.title}
                            </h3>
                          </Link>
                          <p className="mt-1.5 text-xs font-medium text-slate-400">
                            Beersheba Haldwani
                          </p>
                        </div>

                        <Link
                          href={`/blog/${blog?.slug}`}
                          className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E8524B] hover:underline"
                        >
                          Read More
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="mt-6 flex items-center justify-center gap-3">
                <CarouselPrevious className="static h-10 w-10 translate-x-0 translate-y-0 border-white bg-white text-[#3B2565] shadow-sm hover:bg-[#3B2565] hover:text-white" />
                <CarouselNext className="static h-10 w-10 translate-x-0 translate-y-0 border-white bg-white text-[#3B2565] shadow-sm hover:bg-[#3B2565] hover:text-white" />
              </div>
            </Carousel>
          </div>

          {/* Right Column - Upcoming Events */}
          <div className="lg:col-span-5">
            <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-[#3B2565] sm:text-3xl">
              Upcoming Events
            </h2>

            <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-white/80 bg-white p-5 shadow-sm">
              {events?.length > 0 ? (
                events.map((event) => (
                  <div
                    key={event?.id}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3.5 transition-colors hover:border-[#EBE4F9] hover:bg-[#F9F6FF]"
                  >
                    <span className="shrink-0 rounded-full bg-[#F8EF2E] px-3.5 py-1.5 text-center text-xs font-bold text-[#3B2565]">
                      {event?.day || "DATE"}
                    </span>
                    <p className="line-clamp-2 text-sm font-bold leading-snug text-[#3B2565]">
                      {event?.eventName}
                    </p>
                  </div>
                ))
              ) : (
                <div className="flex h-48 items-center justify-center text-center text-sm italic text-slate-400">
                  <div>
                    <p>No upcoming events</p>
                    <p className="mt-1 text-xs">Check back later for updates</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
