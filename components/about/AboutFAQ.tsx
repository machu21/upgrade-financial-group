"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/contact";

export function AboutFAQ() {
  const faqs = [
    {
      q: "What does it mean that Upgrade Financial Group is an independent agency?",
      a: "As an independent agency, our licensed advisors are not employees of any single insurance carrier. We have direct appointments with leading A-rated insurance companies nationwide. This means our loyalty is 100% with you: we compare multiple carriers to find the policy with the best living benefits, lowest cost, and most favorable underwriting for your specific profile.",
    },
    {
      q: "Does working with an independent advisor cost me extra?",
      a: "No. Our advisory consultations, policy reviews, and quote comparisons are 100% free of charge to you. Premium rates are set directly by state insurance regulators and the underwriting insurance companies—meaning you never pay more by working through an independent agent than you would buying direct.",
    },
    {
      q: "How does Upgrade Financial Group differ from traditional life insurance agencies?",
      a: "Most traditional agencies sell old-fashioned policies that only pay out after you die. UFG focuses on modern living benefits, allowing you to accelerate up to 80%–100% of your death benefit while you are still alive if diagnosed with a critical illness, chronic condition, or terminal health event.",
    },
    {
      q: "What age groups and life stages do you work with?",
      a: "We work with clients from ages 10 to 90. Whether you are setting up permanent cash-accumulation coverage for a child, securing income replacement and mortgage protection for a young family, or planning legacy transfer and final expenses for a senior, our carrier network provides options across every generation.",
    },
    {
      q: "Is Upgrade Financial Group affiliated with Upgrade, Inc. (upgrade.com)?",
      a: "No. Upgrade Financial Group is an independent life insurance and living benefits agency led by Founder Benjamin Michael Angeles III and CEO Maristel Bautista-Angeles. We specialize in life insurance, living benefits, and wealth strategies. We are completely separate and not affiliated with, sponsored by, or connected to Upgrade, Inc. (upgrade.com), which provides consumer personal loans, cards, and banking services.",
    },
    {
      q: "How do I get started?",
      a: `Getting started takes less than 15 minutes. You can schedule a confidential discovery call online, email us at ${CONTACT_EMAIL}, or call/text us directly at (714) 854-3451, (714) 930-3996, or (714) 930-3962 (all lines support both calls and SMS text messages). We’ll review your goals and present clear, comparison-ready recommendations with zero sales pressure.`,
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-accent/5 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Questions About <span className="text-primary">Our Agency</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Everything you need to know about our independent advisory model and client-first process.
          </p>
        </div>

        {/* Accordion */}
        <div className="bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 shadow-xl backdrop-blur-sm">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border/50 rounded-2xl px-6 py-2 bg-background/50 data-[state=open]:border-primary/40 data-[state=open]:bg-background/80 transition-all"
              >
                <AccordionTrigger className="text-left font-bold text-foreground text-base sm:text-lg hover:text-primary transition-colors py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 pt-1">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
