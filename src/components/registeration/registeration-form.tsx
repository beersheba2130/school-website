"use client";
import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import axios from "axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  FileText,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const formSchema = z.object({
  classes: z.string().min(1, "Please select a class."),
  name: z.string().min(2, "Please enter the student's full name.").max(60),
  dob: z.string().min(1, "Please select the date of birth."),
  gender: z.string().min(1, "Please select a gender."),
  fatherName: z.string().min(2, "Please enter father's full name.").max(60),
  motherName: z.string().min(2, "Please enter mother's full name.").max(60),
  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  motherPhoneNumber: z
    .string()
    .regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number.")
    .or(z.literal(""))
    .optional(),
  email: z.string().email("Please enter a valid email address."),
  category: z.string().min(1, "Please select a category."),
  lastSchoolName: z.string().max(100).optional(),
  referedBy: z.string().max(60).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent before submitting.",
  }),
});

const CLASS_OPTIONS = [
  { value: "Play Group", label: "Play Group" },
  { value: "Nursery", label: "Nursery" },
  { value: "LKG", label: "LKG" },
  { value: "UKG", label: "UKG" },
  { value: "1", label: "Class I" },
  { value: "2", label: "Class II" },
  { value: "3", label: "Class III" },
  { value: "4", label: "Class IV" },
  { value: "5", label: "Class V" },
  { value: "6", label: "Class VI" },
  { value: "7", label: "Class VII" },
  { value: "8", label: "Class VIII" },
  { value: "9", label: "Class IX" },
  { value: "10", label: "Class X" },
  { value: "11", label: "Class XI" },
  { value: "12", label: "Class XII" },
];

const RegisterationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classes: "",
      name: "",
      dob: "",
      gender: "",
      fatherName: "",
      motherName: "",
      phoneNumber: "",
      motherPhoneNumber: "",
      email: "",
      category: "",
      lastSchoolName: "",
      referedBy: "",
      consent: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSubmitStatus("idle");
    try {
      await axios.post("/api/registeration", {
        classes: values.classes,
        name: values.name,
        fatherName: values.fatherName,
        motherName: values.motherName,
        gender: values.gender,
        email: values.email,
        phoneNumber: values.phoneNumber,
        motherPhoneNumber: values.motherPhoneNumber || "",
        category: values.category,
        lastSchoolName: values.lastSchoolName || "",
        fatherOccupation: "",
        motherOccupation: "",
        annualIncome: "",
        referedBy: values.referedBy || "",
        dob: values.dob,
      });

      setSubmitStatus("success");
      form.reset();
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsLoading(false);
    }
  }

  const inputClass =
    "h-11 rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus-visible:ring-[#3B2565]/25 focus-visible:border-[#3B2565]";
  const labelClass = "text-sm font-medium text-slate-700";

  return (
    <section className="bg-slate-50/40 py-10 px-4 sm:px-6 lg:py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Heading */}
        <div className="mb-10 text-center">
          <span className="mx-auto mb-2 block h-[3px] w-8 rounded-full bg-[#DB2F2F]" />
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Admission Registration &amp; Enquiry
          </h1>
        </div>

        {/* Main Form Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Online Registration Form
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Please fill in accurate student and parent details. Fields marked
              with * are required.
            </p>
          </div>

          {submitStatus === "success" && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-semibold">
                  Registration submitted successfully!
                </p>
                <p className="mt-0.5 text-emerald-700">
                  Thank you for your interest in Beersheba School, Haldwani. Our
                  admissions team will contact you shortly.
                </p>
              </div>
            </div>
          )}

          {submitStatus === "error" && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="font-semibold">Submission failed.</p>
                <p className="mt-0.5 text-red-700">
                  Something went wrong while submitting the form. Please try
                  again or contact our admissions office directly.
                </p>
              </div>
            </div>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
                {/* Class Applying For */}
                <FormField
                  control={form.control}
                  name="classes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Class Applying For *
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClass}>
                            <SelectValue placeholder="Select Class" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CLASS_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Student Full Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Student Full Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          placeholder="Enter student's full name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Date of Birth */}
                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Date of Birth *
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className={inputClass}
                          max={new Date().toISOString().split("T")[0]}
                          min="1990-01-01"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Gender */}
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Gender *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClass}>
                            <SelectValue placeholder="Select Gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Father's Name */}
                <FormField
                  control={form.control}
                  name="fatherName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Father&apos;s Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          placeholder="Enter father's full name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Mother's Name */}
                <FormField
                  control={form.control}
                  name="motherName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Mother&apos;s Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          placeholder="Enter mother's full name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Father's Mobile Number / WhatsApp */}
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Father&apos;s Mobile Number / WhatsApp *
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Mother's Mobile Number */}
                <FormField
                  control={form.control}
                  name="motherPhoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Mother&apos;s Mobile Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email Address */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Email Address *
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          className={inputClass}
                          placeholder="parent@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Category */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Category *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClass}>
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="General">General</SelectItem>
                          <SelectItem value="OBC">OBC</SelectItem>
                          <SelectItem value="SC">SC</SelectItem>
                          <SelectItem value="ST">ST</SelectItem>
                          <SelectItem value="Reserved">Reserved</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Previous School Name */}
                <FormField
                  control={form.control}
                  name="lastSchoolName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Previous School Name (if applicable)
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          placeholder="Leave blank for Play Group / Nursery"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Referred By */}
                <FormField
                  control={form.control}
                  name="referedBy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        Referred By (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          className={inputClass}
                          placeholder="Parent / Alumni / Website"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Privacy Notice & Consent */}
              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex items-start gap-3">
                      <FormControl>
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-[#3B2565] focus:ring-[#3B2565]"
                        />
                      </FormControl>
                      <FormLabel className="text-xs leading-relaxed text-slate-600 font-normal cursor-pointer">
                        I consent to Beersheba Senior Secondary School, Haldwani
                        collecting and using the information submitted in this
                        form solely to process my admission enquiry and contact
                        me regarding admissions.
                      </FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B2565] px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d1b4e] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isLoading ? "Submitting..." : "Submit Admission Enquiry"}
                </button>
              </div>
            </form>
          </Form>
        </div>

        {/* Info Cards Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Admission Procedure */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B2565]/10 text-[#3B2565]">
              <ClipboardList className="h-5 w-5" />
            </div>
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              Admission Procedure
            </h3>
            <ol className="space-y-2.5 text-sm leading-relaxed text-slate-600 list-decimal list-inside">
              <li>
                Submit the online registration form above or visit the school
                office.
              </li>
              <li>
                Interaction / assessment session for the student as per class
                level.
              </li>
              <li>
                Document verification and fee submission to confirm admission.
              </li>
            </ol>
          </div>

          {/* Eligibility Criteria */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B2565]/10 text-[#3B2565]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              Eligibility Criteria
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 list-disc list-inside">
              <li>
                <span className="font-semibold text-slate-800">
                  Play Group / Nursery:
                </span>{" "}
                Minimum 3+ years as of 31st March.
              </li>
              <li>
                <span className="font-semibold text-slate-800">
                  LKG / UKG / Class I:
                </span>{" "}
                Age-appropriate readiness as per CBSE &amp; NEP norms.
              </li>
              <li>
                <span className="font-semibold text-slate-800">
                  Classes II to XII:
                </span>{" "}
                Previous class pass certificate &amp; Transfer Certificate.
              </li>
            </ul>
          </div>

          {/* Required Documents */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B2565]/10 text-[#3B2565]">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              Required Documents
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 list-disc list-inside">
              <li>Birth Certificate (Municipal / Hospital).</li>
              <li>Previous school Transfer Certificate (TC) &amp; Report Card.</li>
              <li>Aadhaar Card copy of student &amp; parents.</li>
              <li>4 recent passport-size photographs.</li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#3B2565] px-6 py-8 text-white shadow-sm md:flex-row md:items-center md:px-10 md:py-9">
          <div>
            <span className="mb-3 inline-block rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/95">
              Admissions Open • Session 2027-2028
            </span>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
              Need Assistance with Admissions?
            </h3>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/80">
              Connect directly with our Admissions Office in Haldwani for class
              availability, fee structure, or campus visit scheduling.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918679774511"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#5CC971] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4cb860]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
            <a
              href="tel:+918679774511"
              className="inline-flex items-center gap-2 rounded-full bg-[#D95B5B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c94a4a]"
            >
              <Phone className="h-4 w-4" />
              Call +91-8679774511
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterationForm;
