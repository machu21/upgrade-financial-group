import { Briefcase, GraduationCap, ShieldCheck, UserCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function IulAudience() {
  const audiences = [
    {
      icon: Briefcase,
      title: "High-Income Earners",
      subtitle: "Maxed Out Your 401(k) / Ineligible for Roth?",
      description: "If your income exceeds Roth IRA limits and you’re already maxing your 401(k), an IUL provides an unlimited tax-advantaged container to accumulate growth without annual dollar caps.",
      fit: "Ideal for: Tech professionals, physicians, executives, and high-income earners.",
      badge: "Tax Diversification",
    },
    {
      icon: GraduationCap,
      title: "Parents & College Planners",
      subtitle: "Funding College Without 529 Penalties",
      description: "Unlike 529 plans that restrict funds strictly to qualified educational expenses (or trigger penalties), IUL cash value can be used for anything—tuition, a down payment, or a business start. Plus, life insurance cash value is excluded from FAFSA financial aid calculations.",
      fit: "Ideal for: Parents planning for children’s education and early adulthood.",
      badge: "FAFSA Exempt",
    },
    {
      icon: ShieldCheck,
      title: "Pre-Retirees (Ages 45–65)",
      subtitle: "Eliminate Sequence-of-Returns Risk",
      description: "A market crash right before or during early retirement can destroy decades of savings. An IUL creates a safe volatility buffer, giving you a 0% floor cash reserve to draw income from while market portfolios recover.",
      fit: "Ideal for: Individuals 5–15 years from retirement seeking downside certainty.",
      badge: "Buffer Asset",
    },
    {
      icon: UserCheck,
      title: "Entrepreneurs & Business Owners",
      subtitle: "Asset Protection & Key-Person Coverage",
      description: "Safeguard business continuity, fund buy-sell agreements, and build tax-favored executive retirement accounts. In many states, permanent life insurance cash value enjoys substantial statutory creditor protection.",
      fit: "Ideal for: Sole proprietors, LLC partners, and corporate founders.",
      badge: "Asset Protection",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            Target Fit
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Who Is An IUL <span className="text-primary">Best Suited For?</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            IUL is a strategic financial tool designed for individuals and families looking to achieve specific tax, protection, and accumulation goals.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((a, i) => (
            <div
              key={i}
              className="bg-accent/20 border border-border/80 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <a.icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-background border border-border text-primary">
                    {a.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary/90 mt-1">
                    {a.subtitle}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {a.description}
                </p>

                <div className="p-4 rounded-xl bg-background/50 border border-border/50 text-xs font-medium text-foreground">
                  {a.fit}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/50">
                <Link
                  href="/iul/form"
                  className="text-xs font-bold text-primary inline-flex items-center gap-1.5 hover:underline"
                >
                  See Custom Illustration For Your Profile <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
