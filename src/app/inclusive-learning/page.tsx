import React from "react";
import Link from "next/link";
import { poppins } from "@/utils/font";
import {
  Accessibility,
  ArrowRight,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Users,
} from "lucide-react";

const SECTIONS = [
  {
    icon: HeartHandshake,
    title: "Support Model",
    body: "Students are supported through individualized attention, regular parent-teacher coordination, and classroom strategies tailored to each learner's strengths and needs. Please contact the school office to discuss the specific support arrangements currently available for your child's grade level.",
  },
  {
    icon: GraduationCap,
    title: "Staff Training & Guidance",
    body: "Our educators work closely with families to foster respectful, patient, and inclusive classroom practices. For verified details on current special-educator qualifications and training programs, parents are welcome to speak directly with the school administration.",
  },
  {
    icon: MessageSquare,
    title: "Communication Methods",
    body: "We encourage clear, consistent communication using visual cues, written reinforcement, and flexible interaction approaches matched to each student's comfort and family preferences. Specific communication tools or sign-language support options can be confirmed during an admission consultation.",
  },
  {
    icon: Accessibility,
    title: "Campus Accessibility",
    body: "Families are encouraged to schedule an in-person campus visit to review seating arrangements, classroom acoustics, visual aids, and mobility access firsthand so we can plan appropriate accommodations together.",
  },
  {
    icon: Users,
    title: "Classroom Integration",
    body: "Inclusive learners participate in academic, cultural, and co-curricular life alongside their peers, building confidence, friendships, and teamwork in a respectful school community.",
  },
  {
    icon: Lock,
    title: "Student Privacy & Dignity",
    body: "Personal learning profiles, medical documents, and support plans are handled confidentially by authorized school staff. Student photographs, stories, or identifying details are never published without explicit parent/guardian consent.",
  },
];

const ADMISSION_STEPS = [
  "Reach out to our school office by phone, email, or visit to request a private consultation.",
  "Meet with the admissions team to discuss your child's communication preferences, learning needs, and any relevant past records.",
  "Tour the campus and review the specific classroom accommodations and support model available for the requested grade.",
  "Complete the standard registration form and required documents once both the family and school agree on a supportive plan.",
];

export default function InclusiveLearningPage() {
  return (
    <main className={`${poppins.className} min-h-screen bg-slate-50/60`}>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#3B2565] via-[#4A2E7E] to-[#2A1A4A] px-4 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FFD700]">
            Embracing Every Voice
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Inclusive Learning Program
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Overview of how Beersheba Senior Secondary School, Haldwani supports
            deaf and hard-of-hearing learners with dignity, privacy, and family
            partnership.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
        {/* Transparency Note */}
        <div className="mb-10 rounded-2xl border border-[#3B2565]/15 bg-white p-5 text-sm leading-relaxed text-slate-600 shadow-sm sm:p-6">
          <strong className="text-[#3B2565]">Family Verification Note:</strong>{" "}
          Support needs vary for every learner. To ensure accurate, up-to-date
          information on current specialist staff, assistive equipment, and
          grade-level accommodations, please contact our admissions office
          directly before enrolling.
        </div>

        {/* 6 Core Areas */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B2565]/10 text-[#3B2565]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mb-2.5 text-lg font-bold text-[#3B2565]">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Admission Process */}
        <div className="mt-10 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8524B]/10 text-[#E8524B]">
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#3B2565]">
                Admission Process
              </h2>
              <p className="text-sm text-slate-500">
                Simple, private steps for families considering our inclusive
                program
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {ADMISSION_STEPS.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3B2565] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Contact Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#3B2565] px-6 py-8 text-white shadow-sm md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-2xl font-bold">
              Speak Confidentially With Our Office
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-white/80">
              Schedule a private consultation regarding accommodations, support
              availability, and campus visits at Civil Lines, Nainital Road,
              Haldwani.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
              <a
                href="tel:+918679774511"
                className="inline-flex items-center gap-1.5 hover:text-[#FFD700]"
              >
                <Phone className="h-4 w-4 text-[#E8524B]" />
                05946-223030, 05946-222256, +91-8679774511
              </a>
              <a
                href="mailto:beershebaschool_hld@rediffmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#FFD700]"
              >
                <Mail className="h-4 w-4 text-[#E8524B]" />
                beershebaschool_hld@rediffmail.com
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/registeration"
              className="inline-flex items-center gap-2 rounded-full bg-[#E8524B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d6433c]"
            >
              Admission Form
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
