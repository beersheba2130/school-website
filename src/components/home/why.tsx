import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";
import Link from "next/link";

const Why = () => {
  const features = [
    {
      title: "Dedicated Faculty",
      desc: "Experienced educators supporting students across academics, values, and co-curricular growth.",
      icon: "/assets/image/teacher-1.png",
      bgColor: "bg-[#D6C9EF]/40",
      textColor: "text-[#3B2565]",
      href: "/message",
      cta: "Meet Our Leadership",
    },
    {
      title: "Our Achievers",
      desc: "Celebrating students who work hard and perform strongly in academics and co-curricular fields.",
      icon: "/assets/image/success-1.png",
      bgColor: "bg-white",
      textColor: "text-[#3B2565]",
      href: "/toppers",
      cta: "View Toppers",
    },
    {
      title: "Campus Care & Supervision",
      desc: "Supervised school premises with visitor protocols and staff support during school hours. Ask our office for current safety procedures.",
      icon: "/assets/image/monitoring-1.png",
      bgColor: "bg-[#D6C9EF]/40",
      textColor: "text-[#3B2565]",
      href: "/contact-us",
      cta: "Contact Office",
    },
    {
      title: "Digital & STEM Learning",
      desc: "Computer laboratory and hands-on Robotics & STEM education helping students build practical skills.",
      icon: "/assets/image/computer-1.png",
      bgColor: "bg-[#3B2565]",
      textColor: "text-white",
      href: "/facility",
      cta: "Explore Facilities",
    },
    {
      title: "Academic Curriculum",
      desc: "Structured CBSE curriculum focused on critical thinking and strong conceptual foundations.",
      icon: "/assets/image/reading-1.png",
      bgColor: "bg-white",
      textColor: "text-[#3B2565]",
      href: "/academics",
      cta: "View Academics",
    },
    {
      title: "Sports & Physical Education",
      desc: "Playground, court sports, and indoor activities promoting physical fitness, teamwork, and sportsmanship.",
      icon: "/assets/image/success-1.png",
      bgColor: "bg-[#3B2565]",
      textColor: "text-white",
      href: "/facility",
      cta: "View Sports Facility",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12 lg:py-24">
      <div className="text-center mb-10 lg:mb-16">
        <Heading3 title="Why Beersheba School" />
        <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-sm lg:text-base font-medium">
          Serving families in Haldwani for over {new Date().getFullYear() - 1977} years, we focus on strong academics, practical learning, and character building.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {features.map((feature, index) => (
          <Link
            key={index}
            href={feature.href}
            className={`${feature.bgColor} ${feature.textColor} p-6 lg:p-8 rounded-[2rem] shadow-lg transition-all duration-300 group hover:-translate-y-2 border border-black/5 flex flex-col justify-between`}
          >
            <div className="flex justify-between items-start mb-4 lg:mb-6">
              <div className="space-y-2 lg:space-y-3">
                 <h4 className="text-lg lg:text-2xl font-black tracking-tight leading-tight">
                   {feature.title}
                 </h4>
                 <div className="h-1 w-10 lg:w-12 rounded-full bg-[#E74040]" />
              </div>
              <div className={`p-2.5 lg:p-3 rounded-2xl ${feature.textColor === 'text-white' ? 'bg-white/10' : 'bg-gray-50'} shrink-0`}>
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={32}
                  height={32}
                  unoptimized={true}
                  className={`${feature.textColor === 'text-white' ? 'brightness-0 invert' : ''} lg:w-10 lg:h-10`}
                />
              </div>
            </div>
            <div className="space-y-4">
              <p className={`text-sm lg:text-base leading-relaxed font-medium ${feature.textColor === 'text-white' ? 'text-white/80' : 'text-gray-600'}`}>
                {feature.desc}
              </p>
              <span className={`inline-block text-xs font-bold uppercase tracking-wider underline-offset-4 group-hover:underline ${feature.textColor === 'text-white' ? 'text-[#FFD700]' : 'text-[#E74040]'}`}>
                {feature.cta} →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Why;
