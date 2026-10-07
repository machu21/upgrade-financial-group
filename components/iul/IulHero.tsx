import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, Lock, Sparkles, Phone, CheckCircle2 } from "lucide-react";

export function IulHero() {
  const highlights = [
    {
      label: "Market Floor",
      value: "0% Floor",
      detail: "Contractual protection against negative index years",
      icon: Lock,
    },
    {
      label: "Tax Advantage",
      value: "IRC §7702",
      detail: "Tax-deferred growth & tax-free policy loan distributions",
      icon: TrendingUp,
    },
    {
      label: "Funding Freedom",
      value: "No IRS Cap",
      detail: "No strict $7,000 or $23,500 annual contribution limits",
      icon: Sparkles,
    },
    {
      label: "Living Coverage",
      value: "Living Benefits",
      detail: "Accelerate funds early for critical, chronic, or terminal illness",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="relative pt-36 md:pt-48 pb-20 px-6 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-primary/12 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Subtle Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1.5px,_transparent_1.5px)] bg-[size:32px_32px] opacity-[0.07] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Top Content */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 fill-primary" />
            Complete Indexed Universal Life Guide
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.08]">
            Grow Wealth With The Market. <br />
            <span className="text-primary drop-shadow-sm">Protect It With A 0% Floor.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-normal">
            Indexed Universal Life (IUL) is one of the most versatile financial vehicles available today. It unites permanent life insurance and living benefits with index-linked cash accumulation that never takes a direct hit from market downturns.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/iul/form"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:scale-105 transition-all shadow-xl shadow-primary/25 group"
            >
              Get Your Custom IUL Illustration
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
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Custom Illustration
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> A-Rated Carrier Network
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero Pressure Advisory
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
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <h.icon className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-primary">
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
