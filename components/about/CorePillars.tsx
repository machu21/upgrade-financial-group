import { BookOpen, HeartPulse, ShieldCheck, Users, Sparkles, Scale } from "lucide-react";

export function CorePillars() {
  const pillars = [
    {
      icon: HeartPulse,
      title: "Lived Experience, Not Theory",
      badge: "Our Foundation",
      description: "Founded by a kidney transplant recipient who personally experienced the power of living benefits during medical hardship. We understand the stakes because we’ve stood in your shoes.",
      gradient: "from-rose-500/20 via-rose-500/5 to-transparent",
      borderHover: "hover:border-rose-500/40",
      iconColor: "text-rose-400",
    },
    {
      icon: Scale,
      title: "100% Client Advocacy",
      badge: "No Captive Agendas",
      description: "As independent contractors, our licensed agents work for you—not a single corporate insurer. We have no carrier quotas, ensuring our recommendations are strictly aligned with your best interests.",
      gradient: "from-primary/20 via-primary/5 to-transparent",
      borderHover: "hover:border-primary/50",
      iconColor: "text-primary",
    },
    {
      icon: BookOpen,
      title: "Education Over Sales Tactics",
      badge: "Total Clarity",
      description: "We demystify complex insurance policies. You’ll understand every coverage option, policy mechanism, and cost breakdown clearly before making any decision. No high-pressure sales.",
      gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
      borderHover: "hover:border-blue-500/40",
      iconColor: "text-blue-400",
    },
    {
      icon: Users,
      title: "Generational Protection (Ages 10–90)",
      badge: "Lifelong Partnership",
      description: "From children and young working parents to business owners and seniors navigating retirement, our carrier network provides tailored living benefit solutions across all generations.",
      gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
      borderHover: "hover:border-emerald-500/40",
      iconColor: "text-emerald-400",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Our Guiding Principles
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            The Pillars of <span className="text-primary">Upgrade Financial Group</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Every client relationship is built on transparency, deep empathy, and an uncompromising standard of service.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className={`group relative bg-accent/20 border border-border/80 rounded-[2.5rem] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-accent/30 ${pillar.borderHover} overflow-hidden flex flex-col justify-between`}
            >
              {/* Subtle gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 ${pillar.iconColor}`}>
                    <pillar.icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-background/80 border border-border text-muted-foreground">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-border/40 flex items-center gap-2 text-xs font-bold text-primary tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Standard of Excellence</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
