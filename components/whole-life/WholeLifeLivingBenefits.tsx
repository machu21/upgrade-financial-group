import { HeartPulse, Activity, Brain, Clock, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export function WholeLifeLivingBenefits() {
  const categories = [
    {
      icon: Activity,
      title: "Critical Illness",
      subtitle: "Sudden Medical Emergencies",
      desc: "Receive an immediate accelerated lump-sum if diagnosed with life-altering health emergencies.",
      triggers: [
        "Invasive Cancer & Leukemia",
        "Heart Attack & Coronary Bypass",
        "Stroke & Paralysis",
        "Major Organ Transplant & Renal Failure",
      ],
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
    },
    {
      icon: Brain,
      title: "Chronic Illness & Memory",
      subtitle: "Long-Term Living Support",
      desc: "Accelerate your policy when you need assistance with daily living or suffer severe cognitive impairment.",
      triggers: [
        "Loss of 2 of 6 Daily Living Activities (ADLs)",
        "Bathing, dressing, eating, or transferring",
        "Severe Cognitive Impairment & Alzheimer's",
        "At-home caregiver or assisted living support",
      ],
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: Clock,
      title: "Terminal Illness",
      subtitle: "End-of-Life Comfort & Dignity",
      desc: "Access the bulk of your death benefit early to spend your final months surrounded by family without financial panic.",
      triggers: [
        "Physician diagnosis of 12–24 months prognosis",
        "Advance up to 80%–100% of death benefit",
        "Pay off mortgage, medical debt, or legacy gifts",
        "100% unrestricted use of accelerated capital",
      ],
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-background relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-rose-500/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 font-bold text-xs tracking-widest uppercase">
            <HeartPulse className="w-3.5 h-3.5" />
            The Upgrade Financial Difference
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Whole Life With Living Benefits: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300">
              Protection For Life, Not Just Death
            </span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Traditional life insurance only pays out after you’re gone. Upgrade Financial Group equips your Whole Life policy with modern living benefits so you can access your own death benefit while you are still alive.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((c, idx) => (
            <div
              key={idx}
              className="bg-accent/20 border border-border/80 rounded-3xl p-8 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl backdrop-blur-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`w-14 h-14 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center ${c.color}`}>
                  <c.icon className="w-7 h-7" />
                </div>

                <div>
                  <span className={`text-[11px] font-extrabold uppercase tracking-wider ${c.color}`}>
                    {c.subtitle}
                  </span>
                  <h3 className="text-2xl font-extrabold text-foreground tracking-tight mt-1">
                    {c.title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.desc}
                </p>

                <div className="pt-4 border-t border-border/40 space-y-2.5">
                  {c.triggers.map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-foreground/80">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${c.color}`} />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/40">
                <Link
                  href="/whole-life/form"
                  className="inline-flex items-center gap-2 text-xs font-bold text-foreground hover:text-primary transition-colors group"
                >
                  Calculate Your Coverage Limit
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* Founder Story Trust Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-accent/30 border border-border/70 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-foreground">Why Living Benefits Are Non-Negotiable For Us</h4>
              <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
                Our founder Benjamin Michael Angeles III is a kidney transplant survivor who experienced firsthand how medical diagnoses can drain a family's finances. That is why we mandate living benefit riders on our policies.
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="text-xs font-extrabold text-primary hover:underline whitespace-nowrap"
          >
            Read Our Founder's Story →
          </Link>
        </div>

      </div>
    </section>
  );
}
