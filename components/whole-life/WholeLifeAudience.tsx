import { Users, Baby, Building2, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function WholeLifeAudience() {
  const audiences = [
    {
      icon: Baby,
      title: "Parents & Grandparents",
      tag: "Child Head Start",
      desc: "Lock in lifetime insurability and microscopic premium rates for children or grandchildren ages 10–18, creating a permanent college and wedding fund.",
      points: [
        "Guaranteed insurability riders as they grow older",
        "Cash value compounding for 50+ years ahead",
        "Protection against future uninsurable diagnoses",
      ],
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: Landmark,
      title: "Conservative Wealth Builders",
      tag: "Infinite Banking & Reserves",
      desc: "Individuals who want a guaranteed cash emergency fund that never loses value during market crashes, while earning competitive annual dividends.",
      points: [
        "Zero exposure to stock market volatility or recessions",
        "Borrow against cash value for real estate or business",
        "Tax-sheltered growth under IRC Section 7702",
      ],
      color: "text-primary",
      bg: "bg-primary/10",
      border: "border-primary/20",
    },
    {
      icon: Users,
      title: "Estate & Legacy Planners",
      tag: "Generational Transfer",
      desc: "High-net-worth families seeking an income tax-free liquidity event to pay federal estate taxes, equalize inheritances, or fund family trusts.",
      points: [
        "100% tax-free death benefit payout under IRC §101(a)",
        "Bypasses probate court delays and legal disputes",
        "Integrates seamlessly into Irrevocable Life Insurance Trusts (ILITs)",
      ],
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
    },
    {
      icon: Building2,
      title: "Business Owners & Key Executives",
      tag: "Executive Continuity",
      desc: "Founders and partners using permanent insurance to fund cross-purchase buy-sell agreements, retain key talent, and secure business loans.",
      points: [
        "Immediate cash liquidity if a critical partner passes away",
        "Cash value is listed as an asset on company balance sheets",
        "Living benefits support executive continuity during critical illness",
      ],
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold text-xs tracking-widest uppercase">
            <Users className="w-3.5 h-3.5" />
            Strategic Compatibility
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Who Benefits Most From <br />
            <span className="text-primary">Whole Life Protection?</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Whole life is a specialized asset designed for those who value absolute permanence, guaranteed cash reserves, and multi-generational security.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((a, i) => (
            <div
              key={i}
              className="bg-accent/25 border border-border/80 rounded-3xl p-7 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl backdrop-blur-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl ${a.bg} border ${a.border} flex items-center justify-center ${a.color}`}>
                    <a.icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-wider ${a.color}`}>
                    {a.tag}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-foreground tracking-tight">
                  {a.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {a.desc}
                </p>

                <div className="pt-3 border-t border-border/40 space-y-2">
                  {a.points.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] font-medium text-foreground/80">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${a.color}`} />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/40">
                <Link
                  href="/whole-life/form"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  Explore Strategies <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
