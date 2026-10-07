import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Lock, Sparkles, CheckCircle2 } from "lucide-react";
import { WholeLifeHero } from "@/components/whole-life/WholeLifeHero";
import { WholeLifePillars } from "@/components/whole-life/WholeLifePillars";
import { WholeLifeSimulator } from "@/components/whole-life/WholeLifeSimulator";
import { WholeLifeComparison } from "@/components/whole-life/WholeLifeComparison";
import { WholeLifeLivingBenefits } from "@/components/whole-life/WholeLifeLivingBenefits";
import { WholeLifeAudience } from "@/components/whole-life/WholeLifeAudience";
import { WholeLifeFAQ } from "@/components/whole-life/WholeLifeFAQ";

export default function WholeLifePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      <main className="flex-grow w-full relative z-10">

        {/* 1. HERO SECTION */}
        <WholeLifeHero />

        {/* 2. FIVE CORE GUARANTEES (FEATURING THE 5 PILLAR VIDEOS) */}
        <WholeLifePillars />

        {/* 3. INTERACTIVE CASH VALUE & DIVIDEND SIMULATOR */}
        <WholeLifeSimulator />

        {/* 4. STRATEGIC COMPARISON: WHOLE LIFE VS TERM VS IUL */}
        <WholeLifeComparison />

        {/* 5. LIVING BENEFITS UPGRADE */}
        <WholeLifeLivingBenefits />

        {/* 6. WHO IS WHOLE LIFE BEST SUITED FOR */}
        <WholeLifeAudience />

        {/* 7. FREQUENTLY ASKED QUESTIONS */}
        <WholeLifeFAQ />

        {/* 8. HIGH-CONVERTING BOTTOM CTA */}
        <section className="border-t border-border/80 py-28 px-6 text-center relative z-10 bg-gradient-to-b from-background via-accent/10 to-background">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/5 border-2 border-primary/25 p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden shadow-2xl backdrop-blur-md">
              
              {/* Radial background ambient styling */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:24px_24px] opacity-15 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs tracking-widest uppercase border border-emerald-500/25">
                  <Sparkles className="w-3.5 h-3.5" />
                  Guaranteed Family Legacy
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                  Ready For Lifelong Certainty? <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-primary">
                    Request Your Free Policy Illustration.
                  </span>
                </h2>

                <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  Lock in level premiums that can never increase and build guaranteed cash value for life. Our independent advisors will generate a clear multi-carrier quote at zero cost.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Link
                    href="/whole-life/form"
                    className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 group"
                  >
                    Build Your Custom Whole Life Quote
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href="tel:7148543451"
                    title="Call or Text (SMS): (714) 854-3451"
                    className="inline-flex items-center gap-2 px-8 py-5 rounded-2xl bg-accent/60 border border-border text-foreground font-bold text-base hover:border-primary/50 hover:bg-accent transition-all"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    Call or Text: (714) 854-3451
                  </a>
                </div>

                <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground border-t border-border/40 mt-8">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Free Policy Illustration
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-emerald-400" /> Level Premiums Locked For Life
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Guaranteed Cash Surrender Value
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
    </div>
  );
}