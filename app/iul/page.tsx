import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Sparkles, CheckCircle2, Lock } from "lucide-react";
import { IulHero } from "@/components/iul/IulHero";
import { IulSimulator } from "@/components/iul/IulSimulator";
import { IulEngines } from "@/components/iul/IulEngines";
import { IulComparison } from "@/components/iul/IulComparison";
import { IulAudience } from "@/components/iul/IulAudience";
import { IulProsCons } from "@/components/iul/IulProsCons";
import { IulFAQ } from "@/components/iul/IulFAQ";

export const metadata: Metadata = {
  title: "Indexed Universal Life (IUL) Insurance & 0% Floor",
  description:
    "Discover how Indexed Universal Life (IUL) pairs market-linked growth with a 0% downside floor, living benefits, and tax-advantaged retirement income under IRC §7702.",
  openGraph: {
    title: "Indexed Universal Life (IUL) Insurance | Upgrade Financial Group",
    description:
      "Market-linked growth, 0% downside protection, tax-advantaged retirement cash access, and living benefits. Get your custom IUL illustration.",
  },
};

export default function IulPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      <main className="flex-grow w-full relative z-10">

        {/* 1. HERO SECTION */}
        <IulHero />

        {/* 2. THE THREE WEALTH ENGINES */}
        <IulEngines />

        {/* 3. INTERACTIVE SIMULATOR (CAPS & FLOORS) */}
        <IulSimulator />

        {/* 4. STRATEGIC COMPARISON: IUL VS 401(K) VS TERM */}
        <IulComparison />

        {/* 5. AUDIENCE FIT: WHO IS IUL BEST SUITED FOR */}
        <IulAudience />

        {/* 6. TRANSPARENT PROS & CONSIDERATIONS */}
        <IulProsCons />

        {/* 7. FREQUENTLY ASKED QUESTIONS */}
        <IulFAQ />

        {/* 8. HIGH-CONVERTING BOTTOM CTA */}
        <section className="border-t border-border/60 py-28 px-6 text-center relative z-10 bg-gradient-to-b from-background to-accent/20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/5 border-2 border-primary/25 p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden shadow-2xl backdrop-blur-sm">
              
              {/* Radial background ambient styling */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:24px_24px] opacity-15 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-primary/10 rounded-full blur-[110px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  Personalized Strategy
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                  Ready To See Your Exact Numbers? <br className="hidden sm:block" />
                  <span className="text-primary">Request A Custom IUL Illustration.</span>
                </h2>

                <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  An IUL must be engineered around your timeline, budget, and family goals. Our independent advisors will generate a clear multi-carrier comparison at zero cost.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Link
                    href="/iul/form"
                    className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 group"
                  >
                    Build Your Custom IUL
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
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Free Illustration
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-emerald-400" /> 0% Downside Floor
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Tax-Advantaged Cash Access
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