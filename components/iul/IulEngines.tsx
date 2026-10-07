import { TrendingUp, DollarSign, HeartPulse, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function IulEngines() {
  const engines = [
    {
      num: "01",
      icon: TrendingUp,
      title: "Market-Linked Cash Accumulation",
      badge: "Growth Engine",
      subtitle: "Upside Potential Without Direct Market Exposure",
      description: "Your money isn't directly invested in equities. Instead, your carrier credits interest based on external indices (such as the S&P 500). When the index rises, you receive interest credited up to a cap. When the index crashes, your 0% floor protects you.",
      bullets: [
        "Annual reset rule locks in accumulated gains annually",
        "0% floor protects against market crashes and bear markets",
        "Credited gains compound tax-deferred year after year",
      ],
      color: "text-emerald-400",
      accentBg: "bg-emerald-500/10",
      borderHover: "hover:border-emerald-500/40",
    },
    {
      num: "02",
      icon: DollarSign,
      title: "Tax-Advantaged Retirement Paycheck",
      badge: "Income Engine",
      subtitle: "Retire Without An IRS Tax Surprise",
      description: "Unlike a Traditional 401(k) where every withdrawal is taxed at ordinary income rates, properly structured IUL policies allow you to access your accumulated cash value through policy loans that are generally received income tax-free under IRC Section 7702.",
      bullets: [
        "Access funds before age 59½ with zero 10% IRS penalties",
        "Distributions don't increase your provisional income or Medicare brackets",
        "No mandatory Required Minimum Distributions (RMDs) at age 73",
      ],
      color: "text-primary",
      accentBg: "bg-primary/10",
      borderHover: "hover:border-primary/50",
    },
    {
      num: "03",
      icon: HeartPulse,
      title: "Living Benefits & Generational Transfer",
      badge: "Protection Engine",
      subtitle: "Coverage That Works While Alive & After You Pass",
      description: "Traditional insurance only pays after you die. An IUL from Upgrade Financial Group incorporates modern living benefits, allowing you to access a substantial portion of your death benefit while living if diagnosed with a qualifying medical event.",
      bullets: [
        "Critical, chronic, and terminal illness accelerated benefits",
        "Remaining death benefit transfers income tax-free to beneficiaries",
        "Bypasses lengthy, public court probate proceedings completely",
      ],
      color: "text-rose-400",
      accentBg: "bg-rose-500/10",
      borderHover: "hover:border-rose-500/40",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <Lock className="w-3.5 h-3.5 text-primary" />
            The Triple Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            The Three Wealth Engines of <span className="text-primary">IUL</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Most financial tools only do one job: an investment grows money but carries risk, while term insurance provides temporary death benefit without cash value. IUL executes three critical roles in one unified contract.
          </p>
        </div>

        {/* 3 Engines Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {engines.map((e, idx) => (
            <div
              key={idx}
              className={`bg-accent/20 border border-border/80 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 shadow-xl group ${e.borderHover}`}
            >
              <div className="space-y-6">
                
                {/* Header: Icon & Num */}
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl ${e.accentBg} border border-border flex items-center justify-center ${e.color} shadow-sm group-hover:scale-110 transition-transform`}>
                    <e.icon className="w-7 h-7" />
                  </div>
                  <span className="text-4xl font-extrabold font-mono text-muted-foreground/30 select-none">
                    {e.num}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">
                    {e.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {e.title}
                  </h3>
                  <p className="text-xs font-semibold text-muted-foreground mt-1">
                    {e.subtitle}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {e.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3 pt-2">
                  {e.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2.5 text-xs font-medium text-foreground">
                      <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${e.color}`} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

              </div>

              <div className="pt-8 mt-6 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Engine {e.num} of 3
                </span>
                <Link
                  href="/iul/form"
                  className="text-xs font-bold text-primary inline-flex items-center gap-1 hover:underline"
                >
                  Configure Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
