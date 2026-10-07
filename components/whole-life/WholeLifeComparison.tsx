"use client";

import { Check, X, Shield, Sparkles, Clock, AlertCircle } from "lucide-react";
import Link from "next/link";

export function WholeLifeComparison() {
  const criteria = [
    {
      feature: "Coverage Duration",
      wholeLife: "Permanent (Never Expires)",
      termLife: "Temporary (10–30 Years)",
      iul: "Permanent (Lifetime Potential)",
      winner: "whole",
    },
    {
      feature: "Premium Stability",
      wholeLife: "100% Fixed & Level Forever",
      termLife: "Fixed for term, then spikes 500%+",
      iul: "Flexible (Can adjust or rise)",
      winner: "whole",
    },
    {
      feature: "Cash Value Accumulation",
      wholeLife: "Guaranteed Table + Dividends",
      termLife: "None ($0 Equity)",
      iul: "Index-Linked (S&P 500 options)",
      winner: "tie",
    },
    {
      feature: "Stock Market Risk",
      wholeLife: "Zero Risk (Contractual Guarantees)",
      termLife: "No Cash Value",
      iul: "0% Floor (No direct market loss)",
      winner: "whole",
    },
    {
      feature: "Living Benefits Acceleration",
      wholeLife: "Included (Critical, Chronic, Terminal)",
      termLife: "Included with top carriers",
      iul: "Included (Full suite)",
      winner: "all",
    },
    {
      feature: "Policy Loan Liquidity",
      wholeLife: "Guaranteed loan rates from cash value",
      termLife: "Not available",
      iul: "Available (Variable or indexed)",
      winner: "whole",
    },
    {
      feature: "Underwriting Complexity",
      wholeLife: "Standard / Medical or Simplified",
      termLife: "Fast / Simplified issue options",
      iul: "Standard / Requires illustration design",
      winner: "term",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/80 bg-accent/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs tracking-widest uppercase">
            <Shield className="w-3.5 h-3.5" />
            Strategic Architecture
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Whole Life vs. Term Life vs. IUL: <br />
            <span className="text-primary">Which Structure Fits Your Plan?</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            There is no one-size-fits-all policy. Here is an honest, side-by-side comparison of how Whole Life stacks up against alternative insurance designs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-accent/25 border border-border/80 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/80 bg-accent/40">
                  <th className="py-5 px-6 text-sm font-extrabold text-foreground tracking-tight w-1/4">
                    Feature & Metric
                  </th>
                  <th className="py-5 px-6 text-sm font-extrabold text-emerald-400 tracking-tight w-1/4 bg-emerald-500/10 border-x border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      Whole Life Insurance
                    </div>
                  </th>
                  <th className="py-5 px-6 text-sm font-extrabold text-muted-foreground tracking-tight w-1/4">
                    Term Life Insurance
                  </th>
                  <th className="py-5 px-6 text-sm font-extrabold text-primary tracking-tight w-1/4">
                    Indexed Universal Life (IUL)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs sm:text-sm">
                {criteria.map((row, idx) => (
                  <tr key={idx} className="hover:bg-accent/30 transition-colors">
                    <td className="py-4 px-6 font-bold text-foreground">
                      {row.feature}
                    </td>

                    {/* Whole Life Column (Highlighted) */}
                    <td className="py-4 px-6 font-extrabold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      {row.wholeLife}
                    </td>

                    {/* Term Life Column */}
                    <td className="py-4 px-6 text-muted-foreground font-medium">
                      {row.termLife}
                    </td>

                    {/* IUL Column */}
                    <td className="py-4 px-6 text-foreground/90 font-medium">
                      {row.iul}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Strategic Summary Box */}
          <div className="p-8 bg-background/50 border-t border-border/80 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <h4 className="text-sm font-extrabold text-emerald-400 uppercase tracking-wide">Choose Whole Life If:</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You want 100% ironclad contractual guarantees, a fixed budget that never changes, guaranteed cash value, and dividends to leave a permanent legacy.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-accent/30 border border-border/60 space-y-2">
              <h4 className="text-sm font-extrabold text-foreground uppercase tracking-wide">Choose Term Life If:</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You need maximum death benefit coverage at the lowest possible monthly premium to cover a mortgage or child-rearing years.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
              <h4 className="text-sm font-extrabold text-primary uppercase tracking-wide">Choose IUL If:</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You want index-linked growth potential with a 0% downside floor, flexible funding schedules, and tax-free retirement supplemental income.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
