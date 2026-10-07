"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export function WholeLifeFAQ() {
  const faqs = [
    {
      q: "How does borrowing against Whole Life cash value work, and do I have to pay it back?",
      a: "When you request a policy loan, you are borrowing directly from the insurance company using your cash value as collateral. There are no credit checks, loan applications, or mandatory monthly repayment schedules. You can pay back the loan at your own pace, or choose not to pay it back—in which case any remaining balance is simply deducted from the death benefit upon passing.",
    },
    {
      q: "Are Whole Life dividends guaranteed?",
      a: "Contractually, dividends are not guaranteed by law because they depend on the insurance carrier's annual profitability, mortality experience, and investment returns. However, premier mutual insurance companies have paid dividends uninterrupted every single year for over 100 to 175 consecutive years, even throughout the Great Depression and global financial crises.",
    },
    {
      q: "How do living benefits work on an Upgrade Financial Group whole life policy?",
      a: "Our policies include accelerated living benefit riders allowing you to access 80% to 100% of your policy's death benefit while you are alive if diagnosed with a qualifying critical illness (such as cancer, heart attack, or stroke), chronic illness (loss of 2 of 6 ADLs), or terminal condition (12–24 months prognosis). The payout is delivered to you in a tax-free lump sum to use however you see fit.",
    },
    {
      q: "Can I take out a whole life policy on my children or grandchildren?",
      a: "Yes. Juvenile whole life policies are available for ages 10 to 18. These policies lock in the lowest possible lifetime premium rate and guarantee future insurability, meaning your children or grandchildren can never be denied coverage later in life regardless of what health diagnoses they may develop as adults.",
    },
    {
      q: "What age range is eligible for Whole Life insurance through Upgrade Financial Group?",
      a: "We work with an extensive network of top-rated carriers offering whole life solutions for individuals between ages 10 and 90. Whether you are funding a juvenile head-start policy, securing mid-life estate protection, or planning senior final expense coverage, we have carrier appointments across every generation.",
    },
    {
      q: "Is Upgrade Financial Group affiliated with Upgrade, Inc. (upgrade.com)?",
      a: "No. Upgrade Financial Group is an independent life insurance and living benefits agency founded by Benjamin Michael Angeles III. We specialize in life insurance, living benefits, and wealth strategies. We are not affiliated with, sponsored by, or connected to Upgrade, Inc. (upgrade.com), which is a consumer lending and neobank company offering personal loans and credit cards.",
    },
    {
      q: "What happens if I encounter financial hardship and can no longer pay my premiums?",
      a: "Whole life offers several contractual safety valves. You can utilize your accumulated cash value to pay premiums via an 'Automatic Premium Loan (APL)', change the policy to 'Reduced Paid-Up' (which stops all future premiums while locking in a permanent, paid-in-full death benefit), or surrender the policy for its net cash value.",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Questions About <span className="text-primary">Whole Life Insurance</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Clear, transparent answers about contractual guarantees, cash accumulation, policy loans, and living benefits.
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
                <AccordionTrigger className="text-left font-bold text-base sm:text-lg text-foreground hover:text-primary transition-colors py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-2 pb-4">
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
