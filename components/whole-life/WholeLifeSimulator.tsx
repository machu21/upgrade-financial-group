"use client";

import { useState } from "react";
import { 
  Calculator, 
  ShieldCheck, 
  TrendingUp, 
  Lock, 
  DollarSign, 
  HeartPulse, 
  ArrowRight,
  Info,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

interface PlanConfig {
  label: string;
  deathBenefit: number;
  monthlyBase: number;
  yr10Guaranteed: number;
  yr10Dividend: number;
  yr20Guaranteed: number;
  yr20Dividend: number;
  yr30Guaranteed: number;
  yr30Dividend: number;
  livingBenefitMax: number;
}

export function WholeLifeSimulator() {
  const [selectedAge, setSelectedAge] = useState<"juvenile" | "adult25" | "adult35" | "adult50">("adult35");
  const [coverageLevel, setCoverageLevel] = useState<"100k" | "250k" | "500k">("250k");

  // Realistic contractual projections based on typical A-rated mutual whole life tables
  const models: Record<string, Record<string, PlanConfig>> = {
    juvenile: {
      "100k": {
        label: "Youth Foundation ($100k)",
        deathBenefit: 100000,
        monthlyBase: 65,
        yr10Guaranteed: 5800,
        yr10Dividend: 2400,
        yr20Guaranteed: 15800,
        yr20Dividend: 9200,
        yr30Guaranteed: 31000,
        yr30Dividend: 28400,
        livingBenefitMax: 80000,
      },
      "250k": {
        label: "Youth Wealth Builder ($250k)",
        deathBenefit: 250000,
        monthlyBase: 145,
        yr10Guaranteed: 14500,
        yr10Dividend: 6200,
        yr20Guaranteed: 39500,
        yr20Dividend: 23500,
        yr30Guaranteed: 78000,
        yr30Dividend: 71500,
        livingBenefitMax: 200000,
      },
      "500k": {
        label: "Youth Executive Head Start ($500k)",
        deathBenefit: 500000,
        monthlyBase: 280,
        yr10Guaranteed: 29000,
        yr10Dividend: 12800,
        yr20Guaranteed: 79000,
        yr20Dividend: 48000,
        yr30Guaranteed: 156000,
        yr30Dividend: 145000,
        livingBenefitMax: 400000,
      },
    },
    adult25: {
      "100k": {
        label: "Young Professional ($100k)",
        deathBenefit: 100000,
        monthlyBase: 95,
        yr10Guaranteed: 8900,
        yr10Dividend: 3200,
        yr20Guaranteed: 22400,
        yr20Dividend: 13500,
        yr30Guaranteed: 41200,
        yr30Dividend: 36800,
        livingBenefitMax: 80000,
      },
      "250k": {
        label: "Prime Growth ($250k)",
        deathBenefit: 250000,
        monthlyBase: 220,
        yr10Guaranteed: 22200,
        yr10Dividend: 8100,
        yr20Guaranteed: 56000,
        yr20Dividend: 34000,
        yr30Guaranteed: 103000,
        yr30Dividend: 92000,
        livingBenefitMax: 200000,
      },
      "500k": {
        label: "Generational Legacy ($500k)",
        deathBenefit: 500000,
        monthlyBase: 425,
        yr10Guaranteed: 44500,
        yr10Dividend: 16500,
        yr20Guaranteed: 112000,
        yr20Dividend: 69000,
        yr30Guaranteed: 207000,
        yr30Dividend: 186000,
        livingBenefitMax: 400000,
      },
    },
    adult35: {
      "100k": {
        label: "Family Protector ($100k)",
        deathBenefit: 100000,
        monthlyBase: 140,
        yr10Guaranteed: 12200,
        yr10Dividend: 4100,
        yr20Guaranteed: 31000,
        yr20Dividend: 18200,
        yr30Guaranteed: 52400,
        yr30Dividend: 44600,
        livingBenefitMax: 80000,
      },
      "250k": {
        label: "Comprehensive Reserve ($250k)",
        deathBenefit: 250000,
        monthlyBase: 325,
        yr10Guaranteed: 30500,
        yr10Dividend: 10400,
        yr20Guaranteed: 77500,
        yr20Dividend: 46000,
        yr30Guaranteed: 131000,
        yr30Dividend: 112000,
        livingBenefitMax: 200000,
      },
      "500k": {
        label: "High Net Worth Vault ($500k)",
        deathBenefit: 500000,
        monthlyBase: 630,
        yr10Guaranteed: 61000,
        yr10Dividend: 21000,
        yr20Guaranteed: 155000,
        yr20Dividend: 92500,
        yr30Guaranteed: 263000,
        yr30Dividend: 226000,
        livingBenefitMax: 400000,
      },
    },
    adult50: {
      "100k": {
        label: "Senior Estate ($100k)",
        deathBenefit: 100000,
        monthlyBase: 245,
        yr10Guaranteed: 19800,
        yr10Dividend: 5400,
        yr20Guaranteed: 46000,
        yr20Dividend: 21500,
        yr30Guaranteed: 68500,
        yr30Dividend: 38200,
        livingBenefitMax: 80000,
      },
      "250k": {
        label: "Estate Liquidity ($250k)",
        deathBenefit: 250000,
        monthlyBase: 580,
        yr10Guaranteed: 49500,
        yr10Dividend: 13800,
        yr20Guaranteed: 115000,
        yr20Dividend: 54000,
        yr30Guaranteed: 172000,
        yr30Dividend: 96000,
        livingBenefitMax: 200000,
      },
      "500k": {
        label: "Legacy Transfer ($500k)",
        deathBenefit: 500000,
        monthlyBase: 1140,
        yr10Guaranteed: 99000,
        yr10Dividend: 28000,
        yr20Guaranteed: 231000,
        yr20Dividend: 109000,
        yr30Guaranteed: 345000,
        yr30Dividend: 194000,
        livingBenefitMax: 400000,
      },
    },
  };

  const active = models[selectedAge][coverageLevel];

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-background relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs tracking-widest uppercase">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Cash Value & Compounding Simulator
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            See How Your Guarantees <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-primary">
              Compound Over Time
            </span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Select an entry age and coverage target to see contractually guaranteed cash surrender values alongside participating dividend growth.
          </p>
        </div>

        {/* Simulator Container */}
        <div className="bg-accent/25 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-md">
          
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-border/60">
            
            {/* Control 1: Age Brackets */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                1. Select Age At Policy Inception
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "juvenile", label: "Child / Youth", sub: "Ages 10–18" },
                  { id: "adult25", label: "Young Adult", sub: "Age 25" },
                  { id: "adult35", label: "Prime Adult", sub: "Age 35" },
                  { id: "adult50", label: "Mature Adult", sub: "Age 50+" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedAge(item.id as any)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      selectedAge === item.id
                        ? "bg-accent/80 border-emerald-400 text-foreground shadow-md shadow-emerald-500/10"
                        : "bg-background/40 border-border/60 text-muted-foreground hover:bg-background/80 hover:text-foreground"
                    }`}
                  >
                    <p className="text-xs font-extrabold leading-tight">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{item.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Coverage Target */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                2. Select Guaranteed Death Benefit
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "100k", label: "$100,000", desc: "Foundation" },
                  { id: "250k", label: "$250,000", desc: "Standard" },
                  { id: "500k", label: "$500,000+", desc: "Executive" },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setCoverageLevel(tier.id as any)}
                    className={`p-3 rounded-2xl text-center border transition-all ${
                      coverageLevel === tier.id
                        ? "bg-accent/80 border-primary text-foreground shadow-md shadow-primary/10"
                        : "bg-background/40 border-border/60 text-muted-foreground hover:bg-background/80 hover:text-foreground"
                    }`}
                  >
                    <p className="text-sm font-extrabold leading-tight">{tier.label}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{tier.desc}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Output Grid */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 5 Cols: Key Metric Highlights */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-background/60 border border-border/60">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Estimated Level Premium</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-foreground">~{formatCurrency(active.monthlyBase)}</span>
                  <span className="text-xs text-muted-foreground font-semibold">/ month</span>
                </div>
                <p className="text-xs text-emerald-400 font-semibold mt-2 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> Locked in permanently — guaranteed never to increase.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-background/60 border border-border/60">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Guaranteed Death Benefit</span>
                <p className="text-2xl sm:text-3xl font-black text-foreground mt-1">{formatCurrency(active.deathBenefit)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Transfers 100% income tax-free under IRC §101(a) directly to your heirs.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Living Benefits Acceleration</span>
                  <HeartPulse className="w-4 h-4 text-rose-400" />
                </div>
                <p className="text-xl sm:text-2xl font-black text-foreground">Up to {formatCurrency(active.livingBenefitMax)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Available early if diagnosed with a critical illness, chronic disability, or terminal health condition.
                </p>
              </div>
            </div>

            {/* Right 7 Cols: Milestone Growth Chart Comparison */}
            <div className="lg:col-span-7 bg-background/40 border border-border/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-extrabold text-foreground">Milestone Cash Value Accumulation</h4>
                  <p className="text-xs text-muted-foreground">Guaranteed Contractual Base vs. Reinvested Dividends</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Guaranteed Cash
                  </span>
                  <span className="flex items-center gap-1.5 text-primary">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Projected Dividends
                  </span>
                </div>
              </div>

              {/* Milestones Bars */}
              <div className="space-y-6 pt-2">
                {[
                  {
                    label: "Year 10",
                    guaranteed: active.yr10Guaranteed,
                    dividend: active.yr10Dividend,
                    total: active.yr10Guaranteed + active.yr10Dividend,
                  },
                  {
                    label: "Year 20",
                    guaranteed: active.yr20Guaranteed,
                    dividend: active.yr20Dividend,
                    total: active.yr20Guaranteed + active.yr20Dividend,
                  },
                  {
                    label: "Year 30",
                    guaranteed: active.yr30Guaranteed,
                    dividend: active.yr30Dividend,
                    total: active.yr30Guaranteed + active.yr30Dividend,
                  },
                ].map((item, i) => {
                  const maxTotal = active.yr30Guaranteed + active.yr30Dividend;
                  const guaranteedPct = (item.guaranteed / maxTotal) * 100;
                  const dividendPct = (item.dividend / maxTotal) * 100;

                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                        <span className="text-foreground">{item.label} Projection</span>
                        <span className="text-primary font-black">{formatCurrency(item.total)} Total Cash</span>
                      </div>

                      {/* Multi-segment progress bar */}
                      <div className="h-6 w-full bg-accent/40 rounded-xl overflow-hidden flex border border-border/40 p-0.5">
                        <div
                          className="bg-emerald-500 rounded-l-lg transition-all duration-700 flex items-center justify-end px-2"
                          style={{ width: `${guaranteedPct}%` }}
                        >
                          <span className="text-[10px] font-bold text-background truncate">
                            {formatCurrency(item.guaranteed)}
                          </span>
                        </div>
                        <div
                          className="bg-primary rounded-r-lg transition-all duration-700 flex items-center justify-end px-2"
                          style={{ width: `${dividendPct}%` }}
                        >
                          <span className="text-[10px] font-bold text-background truncate">
                            +{formatCurrency(item.dividend)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Policy Loan Callout */}
              <div className="p-4 rounded-2xl bg-accent/30 border border-border/50 text-xs text-muted-foreground flex items-start gap-3">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p>
                  <strong>Private Liquidity:</strong> You can borrow up to 90% of your accumulated cash value at any time via low-interest policy loans for college tuition, real estate, or business capital—with no bank credit checks or mandatory repayment schedules.
                </p>
              </div>

            </div>

          </div>

          {/* Bottom Action Footer */}
          <div className="mt-10 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs text-muted-foreground text-center sm:text-left max-w-lg">
              *Projections are educational illustrations based on representative A-rated mutual life insurance tables. Dividends are not guaranteed, but reflect historical performance. Get a binding illustration for your exact age and health.
            </p>

            <Link
              href="/whole-life/form"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 hover:scale-105 transition-all shadow-xl shadow-primary/20 shrink-0"
            >
              Get Your Exact Policy Illustration <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
