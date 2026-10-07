import { Check, X, ShieldAlert, Sparkles, Scale } from "lucide-react";

export function IulComparison() {
  const criteria = [
    {
      feature: "Market Crash Floor (0% Floor)",
      iul: true,
      iulText: "0% Floor (No negative index loss)",
      traditional401k: false,
      traditional401kText: "No floor (Full downside exposure)",
      term: false,
      termText: "N/A (No cash value)",
    },
    {
      feature: "Tax-Free Retirement Income",
      iul: true,
      iulText: "Tax-free via policy loans (IRC §7702)",
      traditional401k: false,
      traditional401kText: "Taxed as ordinary income at withdrawal",
      term: false,
      termText: "N/A (No retirement payouts)",
    },
    {
      feature: "Annual Contribution Limit",
      iul: true,
      iulText: "High flexible limits (no IRS annual cap)",
      traditional401k: false,
      traditional401kText: "Strict IRS cap ($23,500/yr for 2024)",
      term: false,
      termText: "Premium only (no savings)",
    },
    {
      feature: "Penalty-Free Early Access (< 59½)",
      iul: true,
      iulText: "Yes (No IRS 10% penalty)",
      traditional401k: false,
      traditional401kText: "10% IRS penalty + income taxes",
      term: false,
      termText: "No early cash access",
    },
    {
      feature: "Living Benefits for Critical Illness",
      iul: true,
      iulText: "Included (access funds while alive)",
      traditional401k: false,
      traditional401kText: "None (must liquidate retirement)",
      term: false,
      termText: "Rarely included (traditionally death only)",
    },
    {
      feature: "Probate-Free Legacy for Family",
      iul: true,
      iulText: "Immediate tax-free death benefit",
      traditional401k: false,
      traditional401kText: "Heirs pay income tax on withdrawals",
      term: true,
      termText: "Tax-free (if policy is still active)",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <Scale className="w-3.5 h-3.5 text-primary" />
            Strategic Vehicle Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            IUL vs. <span className="text-primary">401(k) & Term Life</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Understanding how different financial accounts work together is the key to building resilient, tax-advantaged wealth.
          </p>
        </div>

        {/* Comparison Matrix */}
        <div className="bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 backdrop-blur-md shadow-2xl overflow-x-auto">
          
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-border/60">
                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground w-1/3">
                  Strategic Feature
                </th>
                <th className="py-4 px-4 text-center rounded-2xl bg-primary/15 border border-primary/30 w-1/4">
                  <span className="text-sm font-extrabold text-primary uppercase tracking-wider block">
                    Indexed Universal Life
                  </span>
                  <span className="text-[11px] text-primary/80 font-medium">UFG Modern Structure</span>
                </th>
                <th className="py-4 px-4 text-center w-1/4">
                  <span className="text-sm font-bold text-foreground uppercase tracking-wider block">
                    Traditional 401(k) / IRA
                  </span>
                  <span className="text-[11px] text-muted-foreground">Standard Wall Street</span>
                </th>
                <th className="py-4 px-4 text-center w-1/6">
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider block">
                    Standard Term Life
                  </span>
                  <span className="text-[11px] text-muted-foreground">Temporary Death Only</span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/40 text-sm">
              {criteria.map((row, i) => (
                <tr key={i} className="hover:bg-accent/30 transition-colors">
                  
                  {/* Feature Title */}
                  <td className="py-5 px-4 font-bold text-foreground">
                    {row.feature}
                  </td>

                  {/* IUL Column */}
                  <td className="py-5 px-4 bg-primary/5 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold text-foreground text-center">
                        {row.iulText}
                      </span>
                    </div>
                  </td>

                  {/* 401k Column */}
                  <td className="py-5 px-4 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                        <X className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs text-muted-foreground text-center">
                        {row.traditional401kText}
                      </span>
                    </div>
                  </td>

                  {/* Term Column */}
                  <td className="py-5 px-4 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        row.term ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-accent/40 text-muted-foreground border border-border"
                      }`}>
                        {row.term ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-xs text-muted-foreground text-center">
                        {row.termText}
                      </span>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </div>
    </section>
  );
}
