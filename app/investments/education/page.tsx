"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  Clock,
  HeartPulse,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Loader2,
  AlertCircle,
  FileText,
  ShieldCheck,
  BookOpen,
  DollarSign
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function EducationInvestmentsPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zipCode: "",
    programInterest: "Vocational Nursing (LVN) - 12 Months",
    educationLevel: "High School Diploma / GED",
    financingInterest: "Tuition Financing Guidance",
    startTimeline: "Immediate / Next Cohort",
    message: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.consent) {
      setErrorMessage("Please check the consent box to proceed.");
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
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        zipCode: "",
        programInterest: "Vocational Nursing (LVN) - 12 Months",
        educationLevel: "High School Diploma / GED",
        financingInterest: "Tuition Financing Guidance",
        startTimeline: "Immediate / Next Cohort",
        message: "",
        consent: false,
      });
    } catch (err: any) {
      console.error("Error submitting education inquiry:", err?.message || err);
      setErrorMessage("Something went wrong with your submission. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const investmentPillars = [
    {
      icon: <GraduationCap className="w-6 h-6 text-primary" />,
      title: "High-Yield Human Capital",
      desc: "Financial wealth begins with earning capacity. Investing in specialized healthcare vocational credentials delivers an immediate, lifelong increase in your wage ceiling.",
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: "Fast-Track 12-Month Program",
      desc: "Complete comprehensive vocational nursing (LVN) instruction and rigorous clinical training in as little as 12 months — entering high-demand careers rapidly without years of stalled momentum.",
    },
    {
      icon: <DollarSign className="w-6 h-6 text-primary" />,
      title: "Strategic Tuition Financing",
      desc: "Upgrade Financial Group guides candidates with structured funding options, income-linked tuition strategies, and financial literacy to prevent toxic student debt.",
    },
    {
      icon: <HeartPulse className="w-6 h-6 text-primary" />,
      title: "Recession-Resilient Industry",
      desc: "Healthcare remains among the fastest-growing and most resilient economic sectors nationwide, guaranteeing ongoing employment demand and career mobility.",
    },
  ];

  const lvnHighlights = [
    "Become a Licensed Vocational Nurse (LVN) in as little as 12 months",
    "Hands-on modern simulation labs & dedicated clinical training",
    "Comprehensive NCLEX-PN board examination preparation",
    "Accredited vocational instruction located in Van Nuys, California",
    "Personalized admissions counseling and student career guidance",
    "Synergistic tuition advisory powered by Upgrade Financial Group",
  ];

  return (
    <div className="min-h-screen pt-40 pb-24 relative overflow-hidden flex flex-col items-center">
      {/* 1. BACKGROUND VIDEO */}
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

      {/* 2. THEME-MATCHED OPACITY OVERLAY */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px] -z-10" />

      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs sm:text-sm font-bold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-primary" /> Strategic Education Alliance
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Invest in Your Greatest Asset: <br />
              <span className="text-primary">Your Career &amp; Healthcare Future</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium max-w-2xl">
              True wealth building isn’t just about where you store money — it begins with how you generate it.
              Upgrade Financial Group has partnered with <strong className="text-foreground">Aberdeen Institute</strong> to
              offer prospective nurses an accelerated pathway into licensed healthcare careers in as little as 12 months,
              backed by smart tuition planning.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { val: "12 Months", label: "Vocational Nursing Program" },
                { val: "LVN License", label: "High-Demand Credential" },
                { val: "Full Support", label: "Tuition & Financial Guidance" },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-2 bg-accent/30 border border-border rounded-full px-4 py-2">
                  <span className="text-sm font-extrabold text-foreground">{s.val}</span>
                  <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href="#inquiry-form"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
              >
                Request Info &amp; Apply <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://www.aberdeeninstitute.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-accent/30 text-foreground font-bold text-base hover:bg-accent/50 border border-border transition-all"
              >
                Visit Aberdeen Institute <ExternalLink className="w-4 h-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Conceptual Image / Partner Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/60 border-[3px] border-border bg-card/60 backdrop-blur-xl p-8 flex flex-col items-center text-center">
              <div className="w-28 h-28 bg-black/40 rounded-3xl border border-white/10 p-3 flex items-center justify-center mb-6 shadow-xl">
                <Image
                  src="/images/aberdeen-logo.png"
                  alt="Aberdeen Institute Logo"
                  width={140}
                  height={140}
                  className="w-full h-full object-contain drop-shadow-md"
                  priority
                />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                Official Education Partner
              </span>
              <h3 className="text-2xl font-bold text-foreground mb-3">Aberdeen Institute</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Accredited institution dedicated to empowering motivated individuals with comprehensive vocational nursing
                and healthcare career training in Van Nuys, CA.
              </p>

              <div className="w-full space-y-3 bg-accent/20 rounded-2xl p-4 border border-border/60 text-left text-xs text-muted-foreground">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>7136 Haskell Ave. Suite 300, Van Nuys, CA 91406</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a href="tel:8182062500" className="text-foreground hover:text-primary transition-colors font-medium">
                    (818) 206-2500
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <a href="mailto:info@aberdeen.institute" className="text-foreground hover:text-primary transition-colors font-medium">
                    info@aberdeen.institute
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 w-full flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Now Enrolling
                </span>
                <Link
                  href="/investments/education/form"
                  className="font-bold text-primary hover:underline flex items-center gap-1"
                >
                  Start Quiz Form &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURES / PILLARS GRID */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-accent/40 text-primary font-bold text-xs tracking-widest uppercase border border-border mb-3">
              The Value Proposition
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Why Education is Your Highest-ROI Investment
            </h2>
            <p className="text-muted-foreground font-medium text-lg">
              Combining rapid career entry with disciplined financial guidance creates long-term generational security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {investmentPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-background/50 backdrop-blur-sm p-8 rounded-3xl border border-border shadow-lg shadow-black/20 hover:border-primary/50 hover:bg-accent/30 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center mb-6 border border-border group-hover:bg-primary/10 transition-colors">
                  <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                    {pillar.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PROGRAM OVERVIEW BANNER */}
        <div className="mb-24 bg-gradient-to-r from-purple-950/30 via-background to-primary/10 border border-border/80 rounded-[3rem] p-8 md:p-14 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary">
                <BookOpen className="w-4 h-4" /> Comprehensive Curriculum
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                Become a Licensed Vocational Nurse in as Little as 12 Months
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Aberdeen Institute provides immersive, career-focused healthcare training designed to prepare students
                for direct entry into high-growth medical facilities, hospitals, clinics, and home health environments.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {lvnHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-background/80 border border-border rounded-3xl p-6 md:p-8 space-y-5 text-center shadow-inner">
              <div className="inline-block p-3 rounded-2xl bg-primary/10 text-primary">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Direct Admissions Pipeline</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Connect directly through Upgrade Financial Group to unlock priority admissions review, personalized
                tuition advisory, and holistic financial guidance.
              </p>
              <div className="pt-2">
                <a
                  href="#inquiry-form"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground font-bold rounded-xl text-sm hover:brightness-110 transition-all shadow-md"
                >
                  Fill Out Inquiry Form <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* STRATEGIC PARTNERS & AFFILIATE INQUIRY FORM */}
        <div id="inquiry-form" className="mb-24 scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-accent/20 border border-border rounded-[3rem] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl shadow-black/20">
            {/* Background ambient light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Left: Partners Info */}
            <div className="lg:col-span-5 space-y-8 z-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Official Educational Partner
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mt-2 mb-4 tracking-tight">
                  Our Strategic Partner
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  We collaborate with premier educational institutions to make impactful career training accessible.
                  Submit your details to receive full program information, catalog disclosures, and tuition consultation.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Partner Institution</p>
                <div className="bg-background/60 border border-border rounded-2xl p-6 flex flex-col items-center text-center max-w-sm backdrop-blur-sm shadow-inner group">
                  <div className="h-24 w-full flex items-center justify-center mb-3">
                    <Image
                      src="/images/aberdeen-logo.png"
                      alt="Aberdeen Institute"
                      width={180}
                      height={90}
                      className="max-h-20 w-auto object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-md"
                    />
                  </div>
                  <h4 className="font-bold text-foreground text-base">Aberdeen Institute</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    7136 Haskell Ave. Suite 300 &bull; Van Nuys, CA 91406
                  </p>
                  <a
                    href="https://www.aberdeeninstitute.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    Visit Official Website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> Next Steps Guarantee
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your information is kept secure. An admissions advisor from Aberdeen Institute and a financial coordinator
                  from Upgrade Financial Group will review your request within 24 business hours.
                </p>
              </div>
            </div>

            {/* Right: Application / Inquiry Form */}
            <div className="lg:col-span-7 bg-background border border-border rounded-3xl p-8 md:p-10 shadow-xl relative z-10 w-full">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1.5">Request Program Information</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Complete this form to explore the Vocational Nursing (LVN) curriculum, admission requirements, and
                      tuition planning options.
                    </p>
                  </div>

                  {/* Error Display */}
                  {errorMessage && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400 animate-in fade-in">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <p className="text-xs font-medium">{errorMessage}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">First Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Maria"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Last Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Santos"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Email Address *</label>
                        <input
                          required
                          type="email"
                          placeholder="e.g. maria@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Phone Number *</label>
                        <input
                          required
                          type="tel"
                          placeholder="e.g. (818) 555-0199"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Zip & Timeline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Zip Code *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. 91406"
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Target Start Date</label>
                        <select
                          value={formData.startTimeline}
                          onChange={(e) => setFormData({ ...formData, startTimeline: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        >
                          <option value="Immediate / Next Cohort" className="bg-background">Immediate / Next Cohort</option>
                          <option value="Within 1-3 Months" className="bg-background">Within 1-3 Months</option>
                          <option value="Within 3-6 Months" className="bg-background">Within 3-6 Months</option>
                          <option value="Exploring Options for Later" className="bg-background">Exploring Options for Later</option>
                        </select>
                      </div>
                    </div>

                    {/* Program & Education Level */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Program of Interest</label>
                        <select
                          value={formData.programInterest}
                          onChange={(e) => setFormData({ ...formData, programInterest: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        >
                          <option value="Vocational Nursing (LVN) - 12 Months" className="bg-background">Vocational Nursing (LVN) - 12 Months</option>
                          <option value="Healthcare Career Training" className="bg-background">Healthcare Career Training</option>
                          <option value="General Information & Advising" className="bg-background">General Information &amp; Advising</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Highest Education Level</label>
                        <select
                          value={formData.educationLevel}
                          onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                          className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        >
                          <option value="High School Diploma / GED" className="bg-background">High School Diploma / GED</option>
                          <option value="Some College Credits" className="bg-background">Some College Credits</option>
                          <option value="Associate Degree" className="bg-background">Associate Degree</option>
                          <option value="Bachelor's Degree or Higher" className="bg-background">Bachelor's Degree or Higher</option>
                        </select>
                      </div>
                    </div>

                    {/* Financing Interest */}
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Tuition &amp; Financing Preference</label>
                      <select
                        value={formData.financingInterest}
                        onChange={(e) => setFormData({ ...formData, financingInterest: e.target.value })}
                        className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      >
                        <option value="Tuition Financing Guidance" className="bg-background">I need tuition financing guidance &amp; payment options</option>
                        <option value="Partial Financing" className="bg-background">Partial financing &amp; installment plans</option>
                        <option value="Self-Pay / Direct Funding" className="bg-background">Self-pay / direct funding</option>
                        <option value="Undecided / Exploring Options" className="bg-background">Undecided / want to consult with advisor</option>
                      </select>
                    </div>

                    {/* Comments */}
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Questions or Notes (Optional)</label>
                      <textarea
                        rows={2}
                        placeholder="Tell us about your background or specific questions you have..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-accent/30 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Consent */}
                    <div className="flex items-start gap-3 pt-2">
                      <input
                        required
                        type="checkbox"
                        id="consent-checkbox"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary accent-primary cursor-pointer"
                      />
                      <label htmlFor="consent-checkbox" className="text-xs text-muted-foreground leading-snug cursor-pointer">
                        I authorize Upgrade Financial Group and Aberdeen Institute to contact me via phone, email, or SMS
                        regarding programs and financial services. Consent is not a condition of purchase.
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:brightness-110 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Processing Application...
                      </>
                    ) : (
                      <>
                        Submit Education Inquiry <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12 animate-in fade-in zoom-in-95 duration-500">
                  <div className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Application Received!</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto text-sm mb-6">
                    Thank you for taking the first step toward your healthcare career. A representative from Aberdeen Institute
                    and an education financing advisor from Upgrade Financial Group will contact you shortly.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 rounded-xl bg-accent text-xs font-bold text-foreground hover:bg-accent/70 transition-all"
                    >
                      Submit Another Inquiry
                    </button>
                    <a
                      href="https://www.aberdeeninstitute.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:brightness-110 transition-all"
                    >
                      Visit Aberdeen Institute
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="bg-accent/40 border border-border rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-black/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="w-20 h-20 bg-background border border-border rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
              <GraduationCap className="w-10 h-10 text-primary" />
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
              Build Career Equity. Accelerate Your Wealth.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every generational wealth journey starts with high-value income streams. Partner with Aberdeen Institute
              and Upgrade Financial Group to unlock your potential.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#inquiry-form"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
              >
                Apply for Education Partnership <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="/partners"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent/40 text-foreground font-bold rounded-2xl hover:bg-accent/60 border border-border transition-all"
              >
                View All Partners
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
