"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ShieldCheck,
  Heart,
  Quote,
  Sparkles,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  GraduationCap,
  Layers,
  HeartHandshake,
} from "lucide-react";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/contact";

export function ExecutiveLeadership() {
  const [activeTab, setActiveTab] = useState<"all" | "benjamin" | "maristel">("all");

  return (
    <section
      id="leadership"
      className="relative py-28 px-6 border-t border-border/60 bg-gradient-to-b from-background via-accent/5 to-background overflow-hidden"
    >
      {/* Background radial lighting */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20 backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 text-primary" />
            Executive Leadership
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            The Leaders Guiding <br className="hidden sm:inline" />
            <span className="text-primary">Upgrade Financial Group</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Leading with lived experience, servant leadership, and an uncompromising standard of integrity to protect families and develop future industry leaders.
          </p>

          {/* Interactive Navigation / View Switcher Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
                activeTab === "all"
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                  : "bg-accent/40 text-muted-foreground border-border/80 hover:text-foreground hover:bg-accent/70 hover:border-primary/40"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Full Leadership Showcase</span>
            </button>

            <button
              onClick={() => setActiveTab("benjamin")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
                activeTab === "benjamin"
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                  : "bg-accent/40 text-muted-foreground border-border/80 hover:text-foreground hover:bg-accent/70 hover:border-primary/40"
              }`}
            >
              <div className="relative w-5 h-5 rounded-full overflow-hidden border border-white/20">
                <Image
                  src="/images/leadership/benjamin-angeles.jpg"
                  alt="Benjamin Michael Angeles III"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <span>Benjamin Michael Angeles III (Founder)</span>
            </button>

            <button
              onClick={() => setActiveTab("maristel")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
                activeTab === "maristel"
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                  : "bg-accent/40 text-muted-foreground border-border/80 hover:text-foreground hover:bg-accent/70 hover:border-primary/40"
              }`}
            >
              <div className="relative w-5 h-5 rounded-full overflow-hidden border border-white/20">
                <Image
                  src="/images/leadership/maristel-angeles.jpg"
                  alt="Maristel Bautista-Angeles"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <span>Maristel Bautista-Angeles (CEO)</span>
            </button>
          </div>

          {/* Quick Direct Access Phone Numbers */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Founder Benjamin:{" "}
              <a href="tel:7149303996" className="text-primary font-bold hover:underline" title="Call or Text Benjamin (714) 930-3996">
                (714) 930-3996
              </a>
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              CEO Maristel:{" "}
              <a href="tel:7149303962" className="text-primary font-bold hover:underline" title="Call or Text CEO (714) 930-3962">
                (714) 930-3962
              </a>
            </span>
            <span className="text-[10px] text-muted-foreground/75 hidden md:inline">(Calls &amp; SMS)</span>
            <span className="hidden sm:inline text-border">•</span>
            <a
              href={CONTACT_EMAIL_HREF}
              className="inline-flex items-center gap-1.5 text-primary font-bold hover:underline"
              title={`Email ${CONTACT_EMAIL}`}
            >
              <Mail className="w-3.5 h-3.5" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        {/* ── PROFILE 1: BENJAMIN MICHAEL ANGELES III (FOUNDER) ── */}
        {(activeTab === "all" || activeTab === "benjamin") && (
          <div
            id="benjamin-angeles"
            className="scroll-mt-28 bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-2xl backdrop-blur-md transition-all duration-500"
          >
            {/* Ambient Corner Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

              {/* Portrait & Executive Credentials (5 cols) */}
              <div className="lg:col-span-5 flex flex-col space-y-6">
                
                {/* Photo Card */}
                <div className="relative group rounded-[2.2rem] p-2 bg-gradient-to-b from-primary/30 via-border/50 to-border/30 border border-primary/20 shadow-2xl overflow-hidden">
                  <div className="relative rounded-[1.9rem] overflow-hidden aspect-[3/4] bg-accent/40">
                    <Image
                      src="/images/leadership/benjamin-angeles.jpg"
                      alt="Benjamin Michael Angeles III - Founder of Upgrade Financial Group"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                    {/* Role badge top left */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-extrabold uppercase tracking-wider shadow-lg">
                        <Sparkles className="w-3.5 h-3.5" />
                        Founder
                      </span>
                    </div>

                    {/* Kidney transplant survivor badge top right */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-white">
                        <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                        Kidney Transplant Survivor
                      </span>
                    </div>

                    {/* Bottom image overlay information */}
                    <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl bg-black/75 border border-white/15 backdrop-blur-xl">
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">
                        Benjamin Michael Angeles III
                      </h3>
                      <p className="text-xs text-primary font-bold tracking-wide uppercase">
                        Founder, Upgrade Financial Group
                      </p>
                      <p className="text-[11px] text-muted-foreground pt-1">
                        Independent Life Insurance &amp; Living Benefits Advocate
                      </p>
                      <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-300 font-medium">Direct Line (Call / SMS):</span>
                        <a
                          href="tel:7149303996"
                          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                          title="Call or Text (714) 930-3996"
                        >
                          <Phone className="w-3 h-3" />
                          (714) 930-3996
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pull Quote Card */}
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/30 backdrop-blur-sm space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Quote className="w-4 h-4 fill-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Guiding Conviction
                    </span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-foreground font-semibold italic leading-relaxed">
                    &ldquo;Tomorrow is never guaranteed, but with the right preparation, guidance, and support, families can face tomorrow with greater strength.&rdquo;
                  </blockquote>
                  <p className="text-xs text-muted-foreground font-medium pt-1 border-t border-primary/20">
                    — Benjamin Michael Angeles III
                  </p>
                </div>

                {/* 4 Pillars of Benjamin's Leadership */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Living Benefits", desc: "Lifelines during crisis", icon: ShieldCheck },
                    { title: "Agent Mentorship", desc: "Growth with integrity", icon: Users },
                    { title: "Early Preparation", desc: "Decide before crisis", icon: Briefcase },
                    { title: "Legacy Focus", desc: "Purpose over numbers", icon: GraduationCap },
                  ].map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-background/50 border border-border/70 hover:border-primary/40 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-primary mb-1">
                        <p.icon className="w-4 h-4" />
                        <span className="text-xs font-bold text-foreground">{p.title}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-tight">{p.desc}</p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Biography & Vision Narrative (7 cols) */}
              <div className="lg:col-span-7 space-y-6">

                {/* Sub-header title */}
                <div className="space-y-2 border-b border-border/60 pb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold tracking-wider uppercase border border-primary/30">
                    Founder&apos;s Story &amp; Leadership
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight">
                    Benjamin Michael Angeles III
                  </h3>
                  <p className="text-sm sm:text-base text-primary font-semibold">
                    Founder, Upgrade Financial Group
                  </p>
                </div>

                {/* Complete Verbatim Bio */}
                <div className="space-y-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
                  
                  {/* Lead paragraph */}
                  <p className="text-foreground/95 font-semibold text-lg sm:text-xl leading-relaxed">
                    For Benjamin Michael Angeles III, Upgrade Financial Group is more than a business. It is a mission shaped by experience, resilience, and a deeply personal understanding of how quickly life can change.
                  </p>

                  <p>
                    Benjamin’s journey has included some of life’s most difficult challenges. After undergoing dialysis and eventually receiving a kidney transplant, he experienced firsthand the physical, emotional, and financial weight that a serious health crisis can place on an individual and a family. It was a season that changed his perspective on life and strengthened his conviction that preparation, protection, and financial education are not simply financial concepts. They can become lifelines when families need them most.
                  </p>

                  <div className="p-5 rounded-2xl bg-accent/40 border-l-4 border-primary border-y border-r border-border/70 text-foreground font-medium text-base">
                    That experience is at the heart of his leadership today.
                  </div>

                  <p>
                    As Founder of Upgrade Financial Group, he is committed to helping individuals and families better understand the financial strategies available to protect what they have worked hard to build. Through education around life insurance, living benefits, retirement strategies, and long-term wealth planning, he believes families should be empowered to make informed decisions before life forces those decisions upon them.
                  </p>

                  <p>
                    Benjamin also believes that lasting impact is created through people. His vision extends beyond serving clients to developing a new generation of financial professionals who lead with integrity, compassion, knowledge, and purpose. Through mentorship and leadership development, he works to create an environment where agents can grow personally and professionally while making a meaningful difference in the lives of others.
                  </p>

                  <p>
                    At its core, Upgrade Financial Group reflects his belief that financial planning should never be only about numbers. It is about protecting families, preserving dreams, creating opportunities, and giving people greater confidence when facing an uncertain future.
                  </p>

                  <p>
                    His own journey taught him that tomorrow is never guaranteed, but with the right preparation, guidance, and support, families can face tomorrow with greater strength.
                  </p>

                  {/* Powerful Concluding Manifesto */}
                  <div className="pt-4 border-t border-border/60">
                    <p className="text-foreground font-semibold text-base sm:text-lg leading-relaxed">
                      Today, Benjamin leads Upgrade Financial Group with a clear purpose: <span className="text-primary">to turn life experience into service, challenges into purpose, and financial education into a lasting legacy</span> for the families and professionals the organization has the privilege to serve.
                    </p>
                  </div>

                </div>

                {/* Direct Connect Action */}
                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/form"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 hover:scale-[1.02] transition-all shadow-lg shadow-primary/20"
                  >
                    Schedule Free Consultation <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:7149303996"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent/60 border border-border text-foreground font-bold text-sm hover:border-primary/50 hover:bg-accent transition-all"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                    Call or Text: (714) 930-3996
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ── PROFILE 2: MARISTEL BAUTISTA-ANGELES (CEO) ── */}
        {(activeTab === "all" || activeTab === "maristel") && (
          <div
            id="maristel-angeles"
            className="scroll-mt-28 bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-2xl backdrop-blur-md transition-all duration-500"
          >
            {/* Ambient Corner Accent */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

              {/* Biography & Vision Narrative (7 cols - on desktop placed on the left or alternating) */}
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-6">

                {/* Sub-header title */}
                <div className="space-y-2 border-b border-border/60 pb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold tracking-wider uppercase border border-primary/30">
                    Chief Executive Officer (CEO)
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight">
                    Maristel Bautista-Angeles
                  </h3>
                  <p className="text-sm sm:text-base text-primary font-semibold">
                    CEO, Upgrade Financial Group
                  </p>
                </div>

                {/* Complete Verbatim Bio */}
                <div className="space-y-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
                  
                  {/* Lead paragraph */}
                  <p className="text-foreground/95 font-semibold text-lg sm:text-xl leading-relaxed">
                    As CEO of Upgrade Financial Group, she brings a leadership style grounded in purpose, compassion, discipline, and a deep commitment to helping families and professionals build stronger futures.
                  </p>

                  <p>
                    Maristel’s leadership is about more than managing a business. It is about creating an organization where people feel supported, educated, valued, and empowered to grow.
                  </p>

                  <p>
                    Working alongside her husband, Benjamin Michael Angeles III, she has witnessed firsthand how quickly life can change. Benjamin’s journey through dialysis and kidney transplantation brought their family face-to-face with uncertainty, resilience, and the importance of preparing for the unexpected. That experience strengthened her belief that financial education and protection should always be approached with empathy, responsibility, and genuine care.
                  </p>

                  <div className="p-5 rounded-2xl bg-accent/40 border-l-4 border-primary border-y border-r border-border/70 text-foreground font-medium text-base">
                    As Chief Executive Officer, she plays a key role in shaping the direction and culture of Upgrade Financial Group, with a strong focus on creating opportunities for agents to grow professionally, develop as leaders, and serve families with integrity and confidence.
                  </div>

                  <p>
                    Together, she and Benjamin share a vision of building an organization that goes beyond financial products, one that helps families understand their options, prepare for life’s uncertainties, and equips professionals to make a meaningful difference.
                  </p>

                  {/* Highlight statement */}
                  <div className="p-6 rounded-2xl bg-primary/10 border border-primary/30 space-y-2">
                    <p className="text-foreground font-bold text-base sm:text-lg italic leading-relaxed">
                      &ldquo;For her, success is measured not only by how far the company grows, but by the lives it touches along the way.&rdquo;
                    </p>
                  </div>

                  {/* Concluding Purpose */}
                  <div className="pt-4 border-t border-border/60">
                    <p className="text-foreground font-semibold text-base sm:text-lg leading-relaxed">
                      Her purpose is clear: <span className="text-primary">to build with compassion, lead with integrity, and help create a stronger legacy</span> for the families and professionals Upgrade Financial Group serves.
                    </p>
                  </div>

                </div>

                {/* Direct Connect Action */}
                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/get-licensed-and-contracted"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 hover:scale-[1.02] transition-all shadow-lg shadow-primary/20"
                  >
                    Join Our Organization <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:7149303962"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent/60 border border-border text-foreground font-bold text-sm hover:border-primary/50 hover:bg-accent transition-all"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                    Call or Text: (714) 930-3962
                  </a>
                  <Link
                    href="/form"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent/40 border border-border/80 text-foreground font-bold text-sm hover:border-primary/50 hover:bg-accent transition-all"
                  >
                    Schedule Consultation
                  </Link>
                </div>

              </div>

              {/* Portrait & Executive Credentials (5 cols - on desktop placed on the right) */}
              <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col space-y-6">
                
                {/* Photo Card */}
                <div className="relative group rounded-[2.2rem] p-2 bg-gradient-to-b from-primary/30 via-border/50 to-border/30 border border-primary/20 shadow-2xl overflow-hidden">
                  <div className="relative rounded-[1.9rem] overflow-hidden aspect-[3/4] bg-accent/40">
                    <Image
                      src="/images/leadership/maristel-angeles.jpg"
                      alt="Maristel Bautista-Angeles - CEO of Upgrade Financial Group"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                    {/* Role badge top left */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-extrabold uppercase tracking-wider shadow-lg">
                        <Sparkles className="w-3.5 h-3.5" />
                        Chief Executive Officer
                      </span>
                    </div>

                    {/* People & Culture badge top right */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-white">
                        <HeartHandshake className="w-3 h-3 text-primary" />
                        Culture &amp; Leadership
                      </span>
                    </div>

                    {/* Bottom image overlay information */}
                    <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl bg-black/75 border border-white/15 backdrop-blur-xl">
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">
                        Maristel Bautista-Angeles
                      </h3>
                      <p className="text-xs text-primary font-bold tracking-wide uppercase">
                        CEO, Upgrade Financial Group
                      </p>
                      <p className="text-[11px] text-muted-foreground pt-1">
                        Organizational Culture, Agent Empowerment &amp; Client Care
                      </p>
                      <div className="pt-2 mt-2 border-t border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-zinc-300 font-medium">Direct Line (Call / SMS):</span>
                          <a
                            href="tel:7149303962"
                            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                            title="Call or Text (714) 930-3962"
                          >
                            <Phone className="w-3 h-3" />
                            (714) 930-3962
                          </a>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-zinc-300 font-medium shrink-0">Email:</span>
                          <a
                            href={CONTACT_EMAIL_HREF}
                            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 truncate"
                            title={`Email ${CONTACT_EMAIL}`}
                          >
                            <Mail className="w-3 h-3 shrink-0" />
                            <span className="truncate">{CONTACT_EMAIL}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pull Quote Card */}
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/30 backdrop-blur-sm space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Quote className="w-4 h-4 fill-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Executive Philosophy
                    </span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-foreground font-semibold italic leading-relaxed">
                    &ldquo;Success is measured not only by how far the company grows, but by the lives it touches along the way.&rdquo;
                  </blockquote>
                  <p className="text-xs text-muted-foreground font-medium pt-1 border-t border-primary/20">
                    — Maristel Bautista-Angeles, CEO
                  </p>
                </div>

                {/* 4 Pillars of Maristel's Leadership */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Empathetic Culture", desc: "Supported & valued teams", icon: Heart },
                    { title: "Agent Development", desc: "Integrity & confidence", icon: Users },
                    { title: "Grounded Leadership", desc: "Discipline & purpose", icon: Award },
                    { title: "Enduring Legacy", desc: "Touching lives forever", icon: ShieldCheck },
                  ].map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-background/50 border border-border/70 hover:border-primary/40 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-primary mb-1">
                        <p.icon className="w-4 h-4" />
                        <span className="text-xs font-bold text-foreground">{p.title}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-tight">{p.desc}</p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
