import Link from "next/link";
import { ArrowRight, ShieldCheck, Lock, PiggyBank, HeartPulse, Phone, CheckCircle2, Award } from "lucide-react";

export function WholeLifeHero() {
  const highlights = [
    {
      label: "Lifelong Guarantee",
      value: "100% Permanent",
      detail: "Your death benefit never expires as long as premiums are paid.",
      icon: ShieldCheck,
      color: "text-emerald-400",
      border: "border-emerald-500/20",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Rate Certainty",
      value: "Locked For Life",
      detail: "Premiums never increase, regardless of age, inflation, or health changes.",
      icon: Lock,
      color: "text-primary",
      border: "border-primary/20",
      bg: "bg-primary/10",
    },
    {
      label: "Cash Reserve",
      value: "Guaranteed Growth",
      detail: "A contractual schedule of guaranteed cash value compounding tax-deferred.",
      icon: PiggyBank,
      color: "text-teal-400",
      border: "border-teal-500/20",
      bg: "bg-teal-500/10",
    },
    {
      label: "Modern Riders",
      value: "Living Benefits",
      detail: "Access 80%–100% of your policy early for critical, chronic, or terminal illness.",
      icon: HeartPulse,
      color: "text-rose-400",
      border: "border-rose-500/20",
      bg: "bg-rose-500/10",
    },
  ];

  return (
    <section className="relative pt-36 md:pt-48 pb-20 px-6 overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-20 opacity-35"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark & Ambient Glows */}
      <div className="absolute inset-0 bg-background/90 -z-10" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Subtle Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:32px_32px] opacity-[0.06] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Top Content */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            <Award className="w-3.5 h-3.5" />
            Timeless Foundation of Generational Certainty
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.08]">
            Lifelong Protection. Guaranteed Cash Value. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-primary drop-shadow-sm">
              Modern Living Benefits Built In.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-normal">
            Whole Life Insurance offers absolute certainty in an uncertain financial world. Enjoy fixed level premiums that never increase, contractually guaranteed cash accumulation, and the ability to accelerate benefits while alive if diagnosed with a serious health condition.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/whole-life/form"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 transition-all shadow-xl shadow-primary/25 group"
            >
              Get Your Free Whole Life Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="tel:7148543451"
              title="Call or Text (SMS): (714) 854-3451"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-accent/40 border border-border/80 text-foreground font-bold text-base hover:border-primary/50 hover:bg-accent/60 transition-all backdrop-blur-sm"
            >
              <Phone className="w-4 h-4 text-primary" />
              Call or Text: (714) 854-3451
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground pt-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> A-Rated Mutual Carriers
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Coverage Available Ages 10–90
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Free Policy Illustration
            </span>
          </div>

        </div>

        {/* 4 Key Pillars Banner */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="bg-accent/25 backdrop-blur-md border border-border/80 rounded-3xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl ${h.bg} border ${h.border} flex items-center justify-center ${h.color} group-hover:scale-110 transition-transform`}>
                  <h.icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-muted-foreground">
                  {h.label}
                </span>
              </div>

              <div>
                <h4 className="text-2xl font-extrabold text-foreground tracking-tight mb-1 group-hover:text-primary transition-colors">
                  {h.value}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {h.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
