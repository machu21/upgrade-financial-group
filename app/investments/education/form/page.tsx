"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Loader2,
  AlertCircle,
  Clock,
  Sparkles,
  DollarSign,
  HeartPulse,
  Award
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function EducationFormPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    programInterest: "Vocational Nursing (LVN) - 12 Months",
    startTimeline: "Immediate / Next Cohort",
    financingInterest: "Tuition Financing Guidance",
    educationLevel: "High School Diploma / GED",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zipCode: "",
    message: "",
    consent: false,
  });

  const totalSteps = 2;

  const isStep1Valid = Boolean(formData.programInterest && formData.startTimeline);
  const isStep2Valid = Boolean(
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.zipCode.trim() &&
    formData.consent
  );

  const handleNext = () => {
    setErrorMessage("");
    if (step === 1 && isStep1Valid) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setErrorMessage("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.consent) {
      setErrorMessage("Please accept the authorization consent to submit.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from("aberdeen_education_requests")
        .insert([
          {
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            zip_code: formData.zipCode,
            program_interest: formData.programInterest,
            education_level: formData.educationLevel,
            financing_interest: formData.financingInterest,
            start_timeline: formData.startTimeline,
            message: formData.message,
            consent: formData.consent,
          },
        ]);

      if (error) throw error;
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Error submitting education form:", err?.message || err);
      setErrorMessage("Something went wrong. Please check your information and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-36 pb-24 relative overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md -z-10" />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-2xl w-full mx-auto px-6 relative z-10">
        {/* Header */}
        {!isSuccess && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Aberdeen Institute &bull; Upgrade Financial Group
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
              Apply for <span className="text-primary">Vocational Healthcare Training</span>
            </h1>
            <p className="text-white/70 text-sm max-w-lg mx-auto">
              Start your journey toward becoming a Licensed Vocational Nurse (LVN) in as little as 12 months.
            </p>
          </div>
        )}

        {/* Main Form Container */}
        <div className="bg-slate-900/90 border border-slate-700/80 rounded-[2.5rem] shadow-2xl shadow-black/80 overflow-hidden flex flex-col min-h-[540px] backdrop-blur-xl">
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{
                width: isSuccess ? "100%" : `${(step / totalSteps) * 100}%`,
              }}
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col flex-grow relative">
            {!isSuccess ? (
              <>
                {/* Error Banner */}
                {errorMessage && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-3 text-red-400 text-sm animate-in fade-in">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{errorMessage}</p>
                  </div>
                )}

                {/* ── STEP 1: Program & Timing ── */}
                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col h-full space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-white">Select Your Program &amp; Goals</h2>
                          <p className="text-xs text-slate-400">Step 1 of 2</p>
                        </div>
                      </div>

                      <div className="h-10 w-24 relative flex items-center justify-end">
                        <Image
                          src="/images/aberdeen-logo.png"
                          alt="Aberdeen"
                          width={60}
                          height={60}
                          className="object-contain max-h-9 w-auto"
                        />
                      </div>
                    </div>

                    {/* Program Option Select */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Program of Interest
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        {[
                          {
                            val: "Vocational Nursing (LVN) - 12 Months",
                            title: "Licensed Vocational Nurse (LVN) Program",
                            subtitle: "12-Month accelerated healthcare credential with hands-on clinical rotations",
                            icon: HeartPulse,
                          },
                          {
                            val: "Healthcare Career Exploration",
                            title: "Healthcare Career Training & Pathways",
                            subtitle: "Explore foundational nursing and clinical certifications",
                            icon: Award,
                          },
                          {
                            val: "Tuition Financing Consultation",
                            title: "Tuition Financing & Investment Planning Only",
                            subtitle: "Explore structured payment options and debt-free education strategies",
                            icon: DollarSign,
                          },
                        ].map((prog) => {
                          const isSelected = formData.programInterest === prog.val;
                          return (
                            <button
                              key={prog.val}
                              type="button"
                              onClick={() => setFormData({ ...formData, programInterest: prog.val })}
                              className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                                isSelected
                                  ? "bg-primary/15 border-primary text-white shadow-lg shadow-primary/10"
                                  : "bg-slate-800/40 border-slate-700/60 text-slate-300 hover:border-slate-500 hover:bg-slate-800/80"
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                  isSelected ? "bg-primary text-black" : "bg-slate-700/60 text-slate-300"
                                }`}
                              >
                                <prog.icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-bold text-sm text-white">{prog.title}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{prog.subtitle}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline & Financing */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          When do you wish to start?
                        </label>
                        <select
                          value={formData.startTimeline}
                          onChange={(e) => setFormData({ ...formData, startTimeline: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-3 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        >
                          <option value="Immediate / Next Cohort">Immediate / Next Cohort</option>
                          <option value="Within 1-3 Months">Within 1-3 Months</option>
                          <option value="Within 3-6 Months">Within 3-6 Months</option>
                          <option value="Exploring Options">Exploring Options</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Tuition Financing Preference
                        </label>
                        <select
                          value={formData.financingInterest}
                          onChange={(e) => setFormData({ ...formData, financingInterest: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-3 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        >
                          <option value="Tuition Financing Guidance">Need Financing Options</option>
                          <option value="Partial Financing">Partial Financing / Payment Plan</option>
                          <option value="Self-Pay / Direct Funding">Self-Pay / Direct Funding</option>
                          <option value="Undecided">Undecided / Exploring</option>
                        </select>
                      </div>
                    </div>

                    {/* Next Button */}
                    <div className="pt-4 mt-auto">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl shadow-lg shadow-primary/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
                      >
                        Continue to Contact Info <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ── STEP 2: Contact Information ── */}
                {step === 2 && (
                  <form onSubmit={handleSubmit} className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col h-full space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <div>
                          <h2 className="text-xl font-bold text-white">Your Contact Details</h2>
                          <p className="text-xs text-slate-400">Step 2 of 2 &bull; Direct Admissions Referral</p>
                        </div>
                      </div>
                    </div>

                    {/* Names */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">First Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="First Name"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Last Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="Last Name"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                        <input
                          required
                          type="email"
                          placeholder="email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                        <input
                          required
                          type="tel"
                          placeholder="(818) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                    </div>

                    {/* Zip Code & Education Level */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Zip Code *</label>
                        <input
                          required
                          type="text"
                          placeholder="Zip Code"
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Education Level</label>
                        <select
                          value={formData.educationLevel}
                          onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        >
                          <option value="High School Diploma / GED">High School Diploma / GED</option>
                          <option value="Some College Credits">Some College Credits</option>
                          <option value="Associate Degree">Associate Degree</option>
                          <option value="Bachelor's Degree or Higher">Bachelor's Degree or Higher</option>
                        </select>
                      </div>
                    </div>

                    {/* Questions */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Questions / Notes (Optional)</label>
                      <textarea
                        rows={2}
                        placeholder="Any questions about the 12-month LVN program or schedule?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
                      />
                    </div>

                    {/* Consent */}
                    <div className="flex items-start gap-2.5 pt-1">
                      <input
                        required
                        type="checkbox"
                        id="form-consent"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-700 text-primary accent-primary cursor-pointer"
                      />
                      <label htmlFor="form-consent" className="text-xs text-slate-400 leading-snug cursor-pointer">
                        I authorize Aberdeen Institute and Upgrade Financial Group to contact me regarding admissions,
                        curriculum, and tuition options.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3 mt-auto">
                      <button
                        type="submit"
                        disabled={isSubmitting || !isStep2Valid}
                        className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl shadow-lg shadow-primary/20 hover:brightness-110 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" /> Submitting Application...
                          </>
                        ) : (
                          <>
                            Submit Application &bull; Free Information <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            ) : (
              /* Success Screen */
              <div className="flex flex-col items-center justify-center h-full text-center py-12 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-emerald-500/15 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Application Received!</h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                  Thank you for applying. An admissions representative from Aberdeen Institute and a tuition advisor
                  from Upgrade Financial Group will review your information and reach out within 24 business hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/investments/education"
                    className="px-6 py-3 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-700 transition-all text-center"
                  >
                    Back to Education Overview
                  </Link>
                  <a
                    href="https://www.aberdeeninstitute.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:brightness-110 transition-all text-center"
                  >
                    Visit Aberdeen Institute
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
