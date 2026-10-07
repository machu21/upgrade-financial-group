import { Check, X, ShieldCheck, Shuffle, HeartHandshake, Award } from "lucide-react";

export function IndependentAdvantage() {
  const comparison = [
    {
      feature: "Who the Agent Works For",
      captive: "The Insurance Carrier (tied to corporate sales quotas)",
      ufg: "You and Your Family (100% fiduciary client focus)",
    },
    {
      feature: "Carrier Options",
      captive: "Only 1 single company’s product line",
      ufg: "Multiple leading A-rated national carriers",
    },
    {
      feature: "Living Benefits Focus",
      captive: "Often strictly death-only or restrictive riders",
      ufg: "Modern living benefits (critical, chronic & terminal)",
    },
    {
      feature: "Age & Health Flexibility",
      captive: "Limited underwriting boxes (frequent declines)",
      ufg: "Broad underwriting eligibility spanning ages 10 to 90",
    },
    {
      feature: "Cost to the Client",
      captive: "Standard retail rates",
      ufg: "Free consultation with customized cost comparisons",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-background relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <Shuffle className="w-3.5 h-3.5 text-primary" />
            The Independent Difference
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Why Working With An Independent Agency <span className="text-primary">Matters</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Most people assume all life insurance agents work the same way. But being independent changes everything about the quality and flexibility of your coverage.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="bg-accent/15 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 backdrop-blur-md shadow-2xl overflow-hidden">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-border/60">
            <div className="md:col-span-4">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Standard Feature</span>
            </div>
            <div className="md:col-span-4 p-4 rounded-2xl bg-accent/20 border border-border/50 text-center">
              <span className="text-xs uppercase tracking-widest text-muted-foreground/80 font-bold block">Traditional Captive Agents</span>
              <span className="text-xs text-muted-foreground/60">(Single Company)</span>
            </div>
            <div className="md:col-span-4 p-4 rounded-2xl bg-primary/15 border border-primary/30 text-center shadow-md">
              <span className="text-xs uppercase tracking-widest text-primary font-extrabold block">Upgrade Financial Group</span>
              <span className="text-xs text-primary/80 font-medium">(Independent Brokerage)</span>
            </div>
          </div>

          <div className="divide-y divide-border/40">
            {comparison.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 py-6 items-center">
                
                {/* Feature Name */}
                <div className="md:col-span-4">
                  <h4 className="text-base font-bold text-foreground">{item.feature}</h4>
                </div>

                {/* Captive Agent */}
                <div className="md:col-span-4 flex items-center gap-3 text-sm text-muted-foreground/80 bg-accent/10 p-3 sm:p-0 rounded-xl sm:bg-transparent">
                  <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 text-red-400">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>{item.captive}</span>
                </div>

                {/* UFG Independent */}
                <div className="md:col-span-4 flex items-center gap-3 text-sm text-foreground font-medium bg-primary/10 p-3 rounded-xl border border-primary/20">
                  <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 text-primary">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{item.ufg}</span>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* 3 Pillar Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="p-6 rounded-2xl bg-accent/15 border border-border/70 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-foreground text-sm mb-1">A-Rated Carriers Only</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We partner only with financially sound, time-tested carriers with proven claims-paying track records.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-accent/15 border border-border/70 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-foreground text-sm mb-1">Personalized Advocacy</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our independent advisors customize policies based on your health history and financial objectives.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-accent/15 border border-border/70 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-foreground text-sm mb-1">Living Benefits by Default</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We advocate for policies that protect you while you’re alive, eliminating traditional coverage gaps.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
