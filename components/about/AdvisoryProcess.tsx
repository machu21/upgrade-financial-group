import { MessageSquare, FileSearch, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AdvisoryProcess() {
  const steps = [
    {
      num: "01",
      icon: MessageSquare,
      title: "15-Minute Discovery Call",
      description: "We listen to your family’s situation, current coverage, budget, and long-term financial goals in a no-obligation, zero-pressure conversation.",
      tag: "Free & Confidential",
    },
    {
      num: "02",
      icon: FileSearch,
      title: "Multi-Carrier Comparison",
      description: "As independent advisors, we shop across top-tier A-rated national carriers to compare quotes, living benefit triggers, and cash-accumulation features.",
      tag: "Unbiased Options",
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: "Tailored Living Protection",
      description: "We help you select and activate the ideal policy. Going forward, we conduct regular reviews as your family, career, and wealth continue to grow.",
      tag: "Lifetime Support",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            Simple & Transparent
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            How We Work <span className="text-primary">With You</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Finding life insurance with modern living benefits shouldn’t be stressful or complicated. Here is our straightforward client roadmap.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 -translate-y-12 z-0 pointer-events-none" />

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative z-10 bg-accent/20 border border-border/80 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <span className="text-4xl font-extrabold text-primary/25 font-mono select-none">
                    {step.num}
                  </span>
                </div>

                <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-3">
                  {step.tag}
                </span>

                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border/50 text-xs font-semibold text-muted-foreground">
                Step {i + 1} of 3
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner beneath roadmap */}
        <div className="mt-16 p-8 rounded-3xl bg-accent/25 border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-foreground">Ready to explore what’s available for your family?</h4>
            <p className="text-sm text-muted-foreground">Consultations are 100% free with no obligation to buy.</p>
          </div>
          <Link
            href="/form"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 hover:scale-105 transition-all shadow-lg shadow-primary/20 shrink-0"
          >
            Get Started Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
