import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";

// Static facilities data — add your facility model to Hygraph to make this dynamic
const FACILITIES = [
  {
    id: "library",
    title: "Library & Resource Centre",
    description: "Our well-stocked library houses thousands of books, periodicals, and digital resources to encourage reading habits and independent research among students.",
    image: "/assets/image/library-bg.jpg",
  },
  {
    id: "labs",
    title: "Laboratory",
    description: "Dedicated science labs equipped with instruments and apparatus, allowing students to conduct experiments and develop practical skills in Physics, Chemistry, and Biology.",
    image: "/assets/image/lab-bg.jpg",
  },
  {
    id: "sports",
    title: "Sports & Games",
    description: "Extensive sports facilities including a large playground, court sports, and indoor games. We encourage students to participate in physical activities to foster teamwork and leadership.",
    image: "/assets/image/sports-facility.jpg",
  },
  {
    id: "computer",
    title: "Computer Lab",
    description: "A modern computer laboratory with high-speed internet provides students with hands-on experience in programming, digital literacy, and emerging technologies like AI and Coding.",
    image: "/assets/image/computer-lab-facility.jpg",
  },
  {
    id: "robotics-stem",
    title: "Robotics & STEM Education",
    description: "Through our partnership with Qoder-Q, our school is nurturing young innovators through hands-on Robotics and STEM education. Students learn to design, build, code and experiment, transforming theoretical knowledge into practical skills.",
    image: "/assets/image/robotics-stem.jpg",
  },
];

const Facilities = () => {
  return (
    <section className="bg-gradient-to-b from-[#FDFBFF] via-[#F9F6FF] to-[#FDFBFF] py-14 px-5 lg:px-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#3B2565] tracking-tight">
            Our School Facilities
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            Explore the modern facilities we offer to enhance the learning
            experience of our students
          </p>
        </div>

        <div className="space-y-10">
          {FACILITIES.map((facility, index) => (
            <div
              key={facility.id}
              className="bg-white rounded-3xl border border-[#EBE4F9] shadow-sm overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className={`${index % 2 === 0 ? "order-1" : "lg:order-2"}`}>
                  <div className="relative h-[300px] lg:h-[380px] overflow-hidden bg-slate-100">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      width={700}
                      height={450}
                      priority={index < 2}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                    />
                  </div>
                </div>
                <div
                  className={`flex justify-center flex-col p-7 lg:p-12 ${index % 2 === 0 ? "order-2" : "lg:order-1"
                    }`}
                >
                  <span className="mb-3 block h-1 w-10 rounded-full bg-[#E8524B]" />
                  <Heading2 title={facility.title} className="!text-2xl md:!text-3xl font-extrabold mb-4" />
                  <p className="text-sm md:text-base leading-relaxed text-slate-600">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
