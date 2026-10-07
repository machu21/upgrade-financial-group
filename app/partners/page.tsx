"use client";

import { 
  ShieldCheck, 
  CheckCircle2, 
  Network,
  Handshake,
  ExternalLink,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PartnersPage() {
  const coreValues = [
    {
      icon: <Network className="w-6 h-6 text-primary" />,
      title: "Vetted Ecosystem",
      description: "We carefully select industry leaders across real estate, finance, education, and technology to ensure our network delivers unparalleled value."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Iron-Clad Security",
      description: "Every partner in our ecosystem operates with the highest level of integrity, ensuring your assets and data are always protected."
    },
    {
      icon: <Handshake className="w-6 h-6 text-primary" />,
      title: "Mutual Growth",
      description: "Our alliances are built on synergistic relationships, designed to scale operations and maximize wealth generation for everyone involved."
    }
  ];

  return (
    <div className="min-h-screen pt-40 pb-24 relative overflow-hidden flex flex-col items-center">
      
      {/* 1. BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* 2. THEME OVERLAY */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px] -z-10" />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="text-primary text-sm font-bold uppercase tracking-widest">Strategic Alliances</p>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            The Power of <br />
            <span className="text-primary">Our Network</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium max-w-2xl mx-auto">
            Upgrade Financial Group partners with elite organizations across the nation to provide comprehensive, secure, and highly efficient wealth-building, real estate, and education solutions.
          </p>
        </div>

        {/* PARTNER LOGOS GRID */}
        <div className="mb-32">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4">Our Trusted Partners</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
          </div>
          
          {/* Centered Grid for Partner Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Capital Holdings Card */}
            <div className="bg-accent/20 border border-border rounded-3xl p-8 flex flex-col justify-between hover:border-primary/50 hover:bg-accent/40 backdrop-blur-sm transition-all duration-300 group shadow-xl">
              <div>
                <a 
                  href="https://capitalholdingsinc.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-28 w-full flex items-center justify-center p-4 bg-background/40 rounded-2xl border border-border/60 group-hover:border-primary/40 transition-all mb-6"
                >
                  <img 
                    src="https://i0.wp.com/capitalholdingsinc.com/wp-content/uploads/2026/01/cropped-CHIwLogoTypeReversed1.png?fit=1444%2C289&ssl=1" 
                    alt="Capital Holdings, Inc." 
                    className="max-h-16 w-auto object-contain opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 brightness-125"
                  />
                </a>
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                    Real Estate Investments
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Capital Holdings, Inc.</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Strategic property acquisitions and land investment opportunities designed to build generational wealth and secure tangible assets.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://capitalholdingsinc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  Visit Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/investments/real-estate"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:brightness-125 transition-all"
                >
                  Explore Real Estate <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Aberdeen Institute Card */}
            <div className="bg-accent/20 border border-border rounded-3xl p-8 flex flex-col justify-between hover:border-primary/50 hover:bg-accent/40 backdrop-blur-sm transition-all duration-300 group shadow-xl">
              <div>
                <a 
                  href="https://www.aberdeeninstitute.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-28 w-full flex items-center justify-center p-4 bg-background/40 rounded-2xl border border-border/60 group-hover:border-primary/40 transition-all mb-6"
                >
                  <Image 
                    src="/images/aberdeen-logo.png" 
                    alt="Aberdeen Institute" 
                    width={180}
                    height={80}
                    className="max-h-20 w-auto object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-md"
                  />
                </a>
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    Healthcare &amp; Vocational Nursing
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Aberdeen Institute</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Become a Licensed Vocational Nurse (LVN) in as little as 12 months. Investing in healthcare education as high-yield human capital.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://www.aberdeeninstitute.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  Visit Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/investments/education"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:brightness-125 transition-all"
                >
                  Explore Education <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* VALUE PROP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {coreValues.map((value, idx) => (
            <div key={idx} className="bg-accent/20 border border-border p-8 rounded-3xl backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
              <div className="w-12 h-12 bg-background border border-border rounded-xl flex items-center justify-center mb-6 shadow-lg">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed italic">
                "{value.description}"
              </p>
            </div>
          ))}
        </div>

        {/* THE "WHY" SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Why Partner With Us?</h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are building a comprehensive ecosystem where financial protection meets tangible asset accumulation and CRM automation. By aligning with Upgrade Financial Group, you tap into a network designed for high-velocity growth.
            </p>
            <ul className="space-y-4">
              {[
                "Access to exclusive, high-converting lead pipelines",
                "Shared resources and industry-leading training",
                "Co-branded marketing and scalable infrastructure"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative rounded-[3rem] overflow-hidden border border-border shadow-2xl">
            <img 
              src="https://www.aristocracy.london/wp-content/uploads/2019/08/the-81-rules-of-handshake-etiquette.jpg" 
              alt="Partnership Handshake" 
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>

      </div>
    </div>
  );
}