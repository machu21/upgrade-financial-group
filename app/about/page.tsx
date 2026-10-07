import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, HeartHandshake, Award, Users } from "lucide-react";
import { FoundersMission } from "@/components/about/FoundersMission";
import { ExecutiveLeadership } from "@/components/about/ExecutiveLeadership";
import { IndependentAdvantage } from "@/components/about/IndependentAdvantage";
import { CorePillars } from "@/components/about/CorePillars";
import { AdvisoryProcess } from "@/components/about/AdvisoryProcess";
import { AboutFAQ } from "@/components/about/AboutFAQ";

export const metadata: Metadata = {
  title: "About Us | Leadership & Our Founding Story",
  description:
    "Learn the story of Upgrade Financial Group, led by Founder Benjamin Michael Angeles III and CEO Maristel Bautista-Angeles. An independent financial organization built on resilience, living benefits, and family protection.",
  openGraph: {
    title: "About Upgrade Financial Group | Leadership & Founding Story",
    description:
      "United by Family. Driven by Purpose. Discover how Founder Benjamin Michael Angeles III and CEO Maristel Bautista-Angeles turned personal challenge into a nationwide mission.",
  },
};

export default function AboutPage() {
  const stats = [
    {
      icon: HeartHandshake,
      val: "100%",
      title: "Independent Advocacy",
      sub: "Working for you, not a single carrier quota",
    },
    {
      icon: Award,
      val: "A-Rated",
      title: "Top-Tier Carriers",
      sub: "Nationwide network of premier underwriters",
    },
    {
      icon: ShieldCheck,
      val: "Living",
      title: "Benefits First",
      sub: "Protection that works while you are alive",
    },
    {
      icon: Users,
      val: "10–90",
      title: "Ages Covered",
      sub: "Comprehensive options for every life stage",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">

      <main className="flex-grow w-full relative z-10">

        {/* ── 1. CINEMATIC HERO SECTION ── */}
        <section className="relative pt-36 md:pt-48 pb-24 px-6 text-center overflow-hidden">
          
          {/* Background Video with smooth dark overlay */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-10"
          >
            <source src="/videos/about-hero.mp4" type="video/mp4" />
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>

          {/* Deep dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background -z-10" />

          {/* Dot pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:28px_28px] opacity-[0.08] pointer-events-none -z-10" />

          {/* Ambient Glow */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/15 rounded-full blur-[130px] pointer-events-none -z-10" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-primary" />
              About Upgrade Financial Group
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.08]">
              Life Insurance Should <br />
              <span className="text-primary drop-shadow-sm">Serve The Living.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-normal">
              Upgrade Financial Group is an independent network of licensed insurance professionals who believe your protection shouldn’t just pay out after you’re gone. We are committed to modern living benefits, fiduciary client advocacy, and multigenerational financial security.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/form"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 transition-all shadow-xl shadow-primary/25"
              >
                Schedule Free Consultation <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7148543451"
                title="Call or Text (SMS): (714) 854-3451"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-accent/40 border border-border/80 text-foreground font-bold text-base hover:border-primary/50 hover:bg-accent/60 transition-all backdrop-blur-sm"
              >
                <Phone className="w-4 h-4 text-primary" />
                Call or Text: (714) 854-3451
              </a>
            </div>
          </div>

          {/* 4 Stat Badges Banner */}
          <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-accent/30 backdrop-blur-md border border-border/80 rounded-3xl p-6 text-left hover:border-primary/40 transition-all duration-300 group shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-extrabold text-foreground font-mono">
                    {s.val}
                  </span>
                </div>
                <h4 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {s.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.sub}
                </p>
              </div>
            ))}
          </div>

        </section>

        {/* ── 2. FOUNDERS' SHARED MISSION & STORY ── */}
        <FoundersMission />

        {/* ── 3. EXECUTIVE LEADERSHIP SPOTLIGHTS (BENJAMIN & MARISTEL) ── */}
        <ExecutiveLeadership />

        {/* ── 3. THE INDEPENDENT BROKER ADVANTAGE ── */}
        <IndependentAdvantage />

        {/* ── 4. OUR 4 CORE GUIDING PILLARS ── */}
        <CorePillars />

        {/* ── 5. ADVISORY ROADMAP / HOW WE WORK ── */}
        <AdvisoryProcess />

        {/* ── 6. AGENCY FAQ ── */}
        <AboutFAQ />

        {/* ── 7. FINAL HIGH-CONVERTING CTA SECTION ── */}
        <section className="border-t border-border/60 py-28 px-6 text-center relative z-10 bg-gradient-to-b from-background to-accent/20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/5 border-2 border-primary/25 p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden shadow-2xl backdrop-blur-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:24px_24px] opacity-15 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-primary/10 rounded-full blur-[110px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
                  Take The Next Step
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                  Protect Your Family's Present. <br className="hidden sm:block" />
                  <span className="text-primary">Upgrade Your Future.</span>
                </h2>

                <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  Book a confidential, zero-pressure 15-minute consultation. We’ll review your family’s needs and show you real multi-carrier options with modern living benefits.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Link
                    href="/form"
                    className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95"
                  >
                    Schedule Free Consultation <ArrowRight className="w-5 h-5" />
                  </Link>

                  <a
                    href="tel:7148543451"
                    title="Call or Text (SMS): (714) 854-3451"
                    className="inline-flex items-center gap-2 px-8 py-5 rounded-2xl bg-accent/60 border border-border text-foreground font-bold text-base hover:border-primary/50 hover:bg-accent transition-all"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    Call or Text: (714) 854-3451
                  </a>
                </div>

                <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground border-t border-border/40 mt-8">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Free Consultation
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> No Hard Sales Quotas
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> A-Rated Carrier Network
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
