import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from "lucide-react";

export function IulProsCons() {
  const pros = [
    {
      title: "Downside Floor Protection",
      desc: "Contract floor (typically 0%) protects your credited interest from negative market years and crashes.",
    },
    {
      title: "Tax-Advantaged Retirement Access",
      desc: "Qualified policy loans and withdrawals in retirement can be taken income tax-free under IRC §7702.",
    },
    {
      title: "Living Benefits Built-In",
      desc: "Accelerate your death benefit early if you suffer a qualifying critical, chronic, or terminal medical illness.",
    },
    {
      title: "No 10% Early IRS Penalty",
      desc: "Access accumulated cash value before age 59½ for life events without paying early retirement withdrawal fees.",
    },
    {
      title: "Flexible Premium Structure",
      desc: "Adjust monthly contributions and face amount over time as your family’s budget and income fluctuate.",
    },
  ];

  const considerations = [
    {
      title: "Capped Annual Upside",
      desc: "Because you are shielded from market losses by a 0% floor, carriers set an annual index cap (typically 9%–12%).",
    },
    {
      title: "Requires Long-Term Horizon",
      desc: "IUL is not a short-term trading account. It is designed to compound over 10+ years to build meaningful cash value.",
    },
    {
      title: "Internal Policy Charges Apply",
      desc: "Cost of insurance, premium charges, and administrative expenses are deducted monthly from cash value.",
    },
    {
      title: "Must Be Structured Properly",
      desc: "Policies must be max-funded and structured properly by an experienced independent advisor to optimize cash growth.",
    },
    {
      title: "Surrender Charge Period",
      desc: "Early cancellation during initial policy years triggers surrender fees before the policy matures.",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            Complete Transparency
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            The Honest Breakdown: <span className="text-primary">Pros & Considerations</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Every financial instrument has trade-offs. We believe in complete transparency so you can make informed decisions with total confidence.
          </p>
        </div>

        {/* Pros & Cons 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Advantages Card */}
          <div className="bg-background/80 border border-emerald-500/30 rounded-[2.5rem] p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-border/60">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">The Advantages</h3>
                  <p className="text-xs text-emerald-400 font-semibold">Why clients choose IUL</p>
                </div>
              </div>

              <div className="space-y-5">
                {pros.map((p, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{p.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border/50 text-xs text-muted-foreground">
              Guaranteed by top-tier A-rated insurance carriers.
            </div>
          </div>

          {/* Considerations Card */}
          <div className="bg-background/80 border border-amber-500/30 rounded-[2.5rem] p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-border/60">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">The Considerations</h3>
                  <p className="text-xs text-amber-400 font-semibold">Important details to keep in mind</p>
                </div>
              </div>

              <div className="space-y-5">
                {considerations.map((c, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <XCircle className="w-5 h-5 text-amber-400/80 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{c.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border/50 text-xs text-muted-foreground">
              Our licensed advisors ensure proper structure before enrollment.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
