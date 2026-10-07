"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  Lock, 
  PiggyBank, 
  TrendingUp, 
  HeartPulse, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

interface Pillar {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  desc: string;
  color: string;
  badgeBg: string;
  badgeBorder: string;
  video: string;
  stat: string;
  statLabel: string;
  benefits: string[];
}

export function WholeLifePillars() {
  const pillars: Pillar[] = [
    {
      id: "permanent",
      icon: ShieldCheck,
      title: "Guaranteed Lifelong Coverage",
      subtitle: "Coverage That Never Expires",
      desc: "Unlike term policies that expire after 10, 20, or 30 years (leaving over 98% of policyholders without a payout), Whole Life is permanent. As long as your premiums are paid, your beneficiaries are guaranteed an income tax-free death benefit under IRC §101(a).",
      color: "text-emerald-400",
      badgeBg: "bg-emerald-500/10",
      badgeBorder: "border-emerald-500/25",
      video: "/videos/whole-life-1.mp4",
      stat: "100%",
      statLabel: "Guaranteed Payout Rate",
      benefits: [
        "Contractual guarantee backed by state legal reserve laws",
        "Bypasses probate court to transfer directly to heirs",
        "Shielded from federal income taxes for beneficiaries",
        "Eliminates the risk of becoming uninsurable in your senior years"
      ]
    },
    {
      id: "fixed-premium",
      icon: Lock,
      title: "Level Premiums Locked For Life",
      subtitle: "Immune to Inflation and Aging",
      desc: "Your premium schedule is fixed on day one and legally cannot increase. While term insurance renewals skyrocket 500%–1,000% at age 65+, your whole life payment remains constant through every economic cycle, market crash, and health transition.",
      color: "text-primary",
      badgeBg: "bg-primary/10",
      badgeBorder: "border-primary/25",
      video: "/videos/whole-life-2.mp4",
      stat: "$0",
      statLabel: "Surprise Rate Increases",
      benefits: [
        "Fixed monthly or annual premium locked in on day one",
        "No cost-of-insurance spikes like standard universal life",
        "Predictable lifetime budgeting for families and estates",
        "Coverage available from ages 10 to 90"
      ]
    },
    {
      id: "cash-value",
      icon: PiggyBank,
      title: "Contractual Guaranteed Cash Value",
      subtitle: "An Emergency Reserve That Grows Tax-Deferred",
      desc: "A designated portion of every dollar you pay accumulates inside your policy's cash surrender value. This cash grows at a guaranteed contractual interest rate specified in your policy contract, creating a rock-solid, tax-sheltered reserve.",
      color: "text-teal-400",
      badgeBg: "bg-teal-500/10",
      badgeBorder: "border-teal-500/25",
      video: "/videos/whole-life-3.mp4",
      stat: "Guaranteed",
      statLabel: "Contractual Cash Table",
      benefits: [
        "Grows tax-deferred under IRS Section 7702",
        "Access funds via low-interest policy loans at any time",
        "No credit check, application fees, or bank underwriting for loans",
        "Unaffected by stock market volatility or bear market crashes"
      ]
    },
    {
      id: "dividends",
      icon: TrendingUp,
      title: "Participating Dividend Potential",
      subtitle: "Share in Carrier Profitability",
      desc: "When you hold a participating whole life policy with top mutual carriers, you are eligible to receive annual dividends. Although not guaranteed, many premier carriers have paid dividends consecutively for over 100+ years through both World Wars and the Great Depression.",
      color: "text-amber-400",
      badgeBg: "bg-amber-500/10",
      badgeBorder: "border-amber-500/25",
      video: "/videos/whole-life-4.mp4",
      stat: "100+ Yrs",
      statLabel: "Mutual Track Record",
      benefits: [
        "Reinvest dividends into 'Paid-Up Additions' (PUAs)",
        "Dramatically supercharges cash accumulation and death benefit",
        "Treated as non-taxable returns of premium by the IRS",
        "Option to receive dividends as annual cash disbursements"
      ]
    },
    {
      id: "living-benefits",
      icon: HeartPulse,
      title: "Accelerated Living Benefits",
      subtitle: "Protection You Don't Have to Die to Use",
      desc: "Upgrade Financial Group believes life insurance must serve you while you are alive. With accelerated living benefit riders, you can access 80% to 100% of your policy's death benefit early to cover mortgage, medical bills, or treatment if diagnosed with a qualifying illness.",
      color: "text-rose-400",
      badgeBg: "bg-rose-500/10",
      badgeBorder: "border-rose-500/25",
      video: "/videos/whole-life-5.mp4",
      stat: "80%–100%",
      statLabel: "Early Acceleration Access",
      benefits: [
        "Critical Illness: Cancer, stroke, heart attack, kidney failure",
        "Chronic Illness: Inability to perform 2 of 6 Activities of Daily Living",
        "Terminal Illness: Diagnosis of 12–24 months life expectancy",
        "Direct lump-sum payouts with no restriction on how funds are spent"
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState(0);
  const current = pillars[activeTab];

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-accent/5 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            The Five Core Guarantees
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            How Whole Life Delivers <br />
            <span className="text-primary">Uncompromising Certainty</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Whole Life is built upon five contractual pillars designed to protect your family today, preserve your liquidity tomorrow, and guarantee your financial legacy forever.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {pillars.map((p, idx) => {
            const isActive = activeTab === idx;
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2.5 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap transition-all duration-300 border ${
                  isActive
                    ? "bg-accent/80 border-primary text-foreground shadow-lg shadow-primary/10"
                    : "bg-accent/20 border-border/60 text-muted-foreground hover:text-foreground hover:bg-accent/40"
                }`}
              >
                <div className={`w-6 h-6 rounded-lg ${p.badgeBg} border ${p.badgeBorder} flex items-center justify-center ${p.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span>{p.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase Card */}
        <div className="bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Video Side (5 cols) */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[460px] border border-border/60 shadow-xl group">
              <video
                key={current.video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              >
                <source src={current.video} type="video/mp4" />
              </video>
              
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

              {/* Floating Stat Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/85 backdrop-blur-md border border-border/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-2xl font-black text-foreground tracking-tight">{current.stat}</p>
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">{current.statLabel}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${current.badgeBg} border ${current.badgeBorder} flex items-center justify-center ${current.color}`}>
                  <current.icon className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Content Side (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className={`px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${current.badgeBg} ${current.color} border ${current.badgeBorder}`}>
                  Pillar 0{activeTab + 1}
                </span>
                <span className="text-xs font-semibold text-muted-foreground tracking-wide">
                  {current.subtitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
                {current.title}
              </h3>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {current.desc}
              </p>

              {/* Bulleted Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {current.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-background/50 border border-border/40">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${current.color}`} />
                    <span className="text-xs sm:text-sm font-medium text-foreground/90 leading-snug">{b}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Card Controls */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border/40">
                <Link
                  href="/whole-life/form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 transition-all shadow-md shadow-primary/20"
                >
                  Illustrate This Pillar <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab((prev) => (prev > 0 ? prev - 1 : pillars.length - 1))}
                    className="px-3.5 py-2 rounded-lg bg-accent/40 border border-border/60 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setActiveTab((prev) => (prev < pillars.length - 1 ? prev + 1 : 0))}
                    className="px-3.5 py-2 rounded-lg bg-accent/40 border border-border/60 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
                  >
                    Next Pillar
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
