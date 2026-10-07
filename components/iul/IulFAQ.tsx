"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export function IulFAQ() {
  const faqs = [
    {
      q: "How do tax-free policy loans work in retirement?",
      a: "Under Internal Revenue Code Section 7702, cash value within a permanent life insurance policy accumulates tax-deferred. When you take distributions in retirement, you can withdraw your principal basis tax-free, and take subsequent funds as policy loans against your cash value. Because loan proceeds are not considered taxable income, they are generally received 100% income tax-free, don't impact your Medicare premium brackets, and don't trigger Required Minimum Distributions (RMDs).",
    },
    {
      q: "Is my money directly invested in the stock market?",
      a: "No. Your cash value is never directly placed in equities or mutual funds. Instead, it remains backed by the legal reserves of an A-rated insurance company. The carrier uses financial instruments to credit interest to your account based on the performance of an external index (such as the S&P 500). If the index drops, your contract's 0% floor ensures your credited interest is protected.",
    },
    {
      q: "What happens in a year when the market crashes 20% or 30%?",
      a: "Your credited index interest will simply be 0% for that period. You will not lose money due to market declines. However, normal monthly administrative charges and cost of insurance fees are still deducted from your account. The primary benefit is that your principal baseline is preserved, so you don't have to spend years climbing out of a market deficit when the market recovers.",
    },
    {
      q: "Can I access my cash value before age 59½ without penalties?",
      a: "Yes. Unlike 401(k) plans or Traditional IRAs that penalize you with a 10% IRS early withdrawal fine if accessed before age 59½, an IUL policy allows you to access your available cash value at any age for any reason—whether to purchase real estate, pay college tuition, or handle emergency expenses.",
    },
    {
      q: "How much should I contribute monthly to make an IUL effective?",
      a: "Because an IUL has internal administrative and insurance costs, it performs best when it is 'max-funded'—minimizing the death benefit relative to the cash you contribute. Most clients contribute between $250 to $2,000+ per month depending on their goals, age, and timeline. Our licensed advisors will illustrate multiple funding scenarios during your free consultation.",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Questions About <span className="text-primary">Indexed Universal Life</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Everything you need to know about how an IUL works, how interest is credited, and how to access your money.
          </p>
        </div>

        {/* Accordion Card */}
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
