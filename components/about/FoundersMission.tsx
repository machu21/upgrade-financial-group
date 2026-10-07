import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  Quote,
  ArrowRight,
  Sparkles,
  Users,
  Compass,
  CheckCircle2,
} from "lucide-react";

export function FoundersMission() {
  const principles = [
    {
      title: "Communication",
      desc: "Open, honest guidance so families and agents always have absolute clarity.",
    },
    {
      title: "Preparation",
      desc: "Putting protection in place before life forces urgent decisions upon you.",
    },
    {
      title: "Trust",
      desc: "Uncompromising integrity in every recommendation, carrier selection, and policy review.",
    },
    {
      title: "Shared Vision",
      desc: "Building a multi-generational legacy that safeguards families and empowers leaders.",
    },
  ];

  return (
    <section
      id="founders"
      className="relative py-28 px-6 overflow-hidden border-t border-border/60 bg-gradient-to-b from-background via-accent/10 to-background"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_1px,_transparent_1px)] bg-[size:32px_32px] opacity-[0.04] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20 backdrop-blur-sm">
            <Heart className="w-3.5 h-3.5 fill-primary text-primary" />
            The Heart of Upgrade Financial Group
          </div>

          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
              Benjamin &amp; Maristel Bautista-Angeles
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              United by Family. <br className="hidden sm:inline" />
              <span className="text-primary">Driven by Purpose.</span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-1">
            For Benjamin and Maristel Bautista-Angeles, protecting families is more than a professional mission — it is deeply personal.
          </p>
        </div>

        {/* Cinematic 2-Column Split: Portrait + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">

          {/* Left Column: Visual Showcase (High-Res Executive Portrait) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative group rounded-[2.5rem] p-2 bg-gradient-to-b from-primary/30 via-border/50 to-border/30 border border-primary/20 shadow-2xl backdrop-blur-md overflow-hidden">
              
              {/* Outer decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none" />

              <div className="relative rounded-[2.2rem] overflow-hidden aspect-[3/4] bg-accent/40">
                <Image
                  src="/images/leadership/benjamin-and-maristel.jpg"
                  alt="Benjamin and Maristel Bautista-Angeles - Founders of Upgrade Financial Group"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />

                {/* Gradient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white tracking-wide">
                    <Sparkles className="w-3 h-3 text-primary" />
                    Founding Partners
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-md text-[11px] font-bold text-primary tracking-wide">
                    United by Purpose
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl bg-black/75 border border-white/15 backdrop-blur-xl space-y-2">
                  <div className="flex items-center gap-2 text-primary">
                    <Quote className="w-4 h-4 fill-primary" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Founders&apos; Guiding Truth
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/95 italic leading-snug">
                    &ldquo;When you have experienced how fragile life can be, protecting the people you love becomes more than a responsibility — it becomes a purpose.&rdquo;
                  </p>
                  <p className="text-[11px] text-muted-foreground pt-1 border-t border-white/10 font-medium">
                    Benjamin &amp; Maristel Bautista-Angeles
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Principles Pill Grid */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              {principles.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-accent/20 border border-border/70 backdrop-blur-sm space-y-1 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-tight">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Deep Narrative Card */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-accent/25 border border-border/80 backdrop-blur-md rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            
            {/* Subtle background glow & watermark quote */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <span className="absolute -top-6 right-8 text-[160px] font-serif text-primary/[0.06] select-none pointer-events-none leading-none">
              “
            </span>

            <div className="relative z-10 space-y-6">

              {/* Tag / Identity badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold tracking-wider uppercase border border-primary/30">
                  Shared Journey &amp; Calling
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  Husband &amp; Wife • Co-Founders • Executive Leaders
                </span>
              </div>

              {/* Lead Headline */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-snug">
                Turning Life&apos;s Greatest Crisis Into a Lifelong Mission to Protect Others.
              </h3>

              {/* Narrative Paragraphs */}
              <div className="space-y-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
                <p className="text-foreground/90 font-medium leading-relaxed">
                  As husband and wife, they have experienced firsthand how quickly life can change. Benjamin’s journey through dialysis and a kidney transplant brought their family through a season of uncertainty that tested their strength, faith, resilience, and preparation. It gave them a deeper understanding of what it truly means to protect the people you love, not only emotionally, but financially as well.
                </p>

                <p>
                  That experience became part of the foundation behind <strong className="text-foreground">Upgrade Financial Group</strong>.
                </p>

                {/* Golden Highlight Callout Banner */}
                <div className="my-6 p-6 rounded-2xl bg-primary/10 border-l-4 border-primary border-y border-r border-primary/20 backdrop-blur-sm space-y-2">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    The Core Philosophy
                  </div>
                  <p className="text-foreground text-sm sm:text-base font-semibold leading-relaxed">
                    Together, they chose to turn one of the most challenging chapters of their lives into a greater purpose: helping other families become better prepared for the unexpected. They share the belief that financial protection should never begin only after a crisis happens. It begins with education, thoughtful planning, and making informed decisions while there is still time to prepare.
                  </p>
                </div>

                <p>
                  Today, they lead Upgrade Financial Group side by side, combining Benjamin’s vision and passion for financial education with Maristel’s commitment to leadership, people development, and building a strong organizational culture.
                </p>

                <p>
                  Their partnership reflects the same principles they encourage families to embrace: communication, preparation, trust, and a shared vision for the future.
                </p>

                <p>
                  For Benjamin and Maristel, success is not simply measured by business growth. It is measured by the families who feel more secure, the agents who discover their potential, and the lives that are better prepared because someone took the time to educate, guide, and care.
                </p>

                <p className="text-foreground font-medium pt-2">
                  Together, they are committed to sharing that purpose with every family and professional they have the privilege to serve.
                </p>
              </div>

            </div>

            {/* Bottom Actions & Jump Links */}
            <div className="relative z-10 pt-8 mt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Meet Our Executive Leadership</p>
                  <p className="text-[11px] text-muted-foreground">Benjamin Michael Angeles III &amp; Maristel Bautista-Angeles</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent/60 border border-border/80 text-foreground font-bold text-xs sm:text-sm hover:border-primary/50 hover:bg-accent transition-all"
                >
                  <Users className="w-4 h-4 text-primary" />
                  View Executive Profiles
                </a>
                <Link
                  href="/form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:brightness-110 hover:scale-[1.02] transition-all shadow-lg shadow-primary/25"
                >
                  Schedule Consultation <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
