"use client";

import { useState } from "react";
import { TrendingUp, ShieldCheck, Lock, AlertCircle, RefreshCw, Sparkles, CheckCircle2 } from "lucide-react";

type ScenarioKey = "cycle" | "crash" | "bull";

interface YearData {
  year: string;
  marketReturn: number;
  iulCredited: number;
  marketBalance: number;
  iulBalance: number;
  note: string;
}

export function IulSimulator() {
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>("cycle");

  const scenarios: Record<ScenarioKey, { title: string; subtitle: string; years: YearData[] }> = {
    cycle: {
      title: "Real-World Volatility Cycle",
      subtitle: "See how avoiding negative market drops helps cash value compound over 4 unpredictable years.",
      years: [
        {
          year: "Year 1",
          marketReturn: 18,
          iulCredited: 10,
          marketBalance: 118000,
          iulBalance: 110000,
          note: "Market rallies +18%. IUL reaches 10% annual cap.",
        },
        {
          year: "Year 2",
          marketReturn: -22,
          iulCredited: 0,
          marketBalance: 92040,
          iulBalance: 110000,
          note: "Market crashes -22%. 0% Floor protects IUL from losing credited value!",
        },
        {
          year: "Year 3",
          marketReturn: 14,
          iulCredited: 10,
          marketBalance: 104925,
          iulBalance: 121000,
          note: "Market recovers +14% but is still below its peak. IUL compounds from its preserved baseline!",
        },
        {
          year: "Year 4",
          marketReturn: -10,
          iulCredited: 0,
          marketBalance: 94432,
          iulBalance: 121000,
          note: "Market drops again. IUL stays locked at $121,000, widening the advantage.",
        },
      ],
    },
    crash: {
      title: "Severe Market Crash Scenario",
      subtitle: "What happens when a 2008-style crisis hits the stock market?",
      years: [
        {
          year: "Year 1",
          marketReturn: 24,
          iulCredited: 10,
          marketBalance: 124000,
          iulBalance: 110000,
          note: "Late-stage bull market +24%. IUL caps at +10%.",
        },
        {
          year: "Year 2",
          marketReturn: -37,
          iulCredited: 0,
          marketBalance: 78120,
          iulBalance: 110000,
          note: "Severe crash (-37%). Market portfolio loses $45k+. IUL is protected by 0% floor.",
        },
        {
          year: "Year 3",
          marketReturn: 15,
          iulCredited: 10,
          marketBalance: 89838,
          iulBalance: 121000,
          note: "Market rebounds +15% but remains deep in the red. IUL gains +10% on full balance.",
        },
        {
          year: "Year 4",
          marketReturn: 12,
          iulCredited: 10,
          marketBalance: 100618,
          iulBalance: 133100,
          note: "Market barely breaks even ($100k). IUL has grown to $133,100!",
        },
      ],
    },
    bull: {
      title: "Steady Expansion Scenario",
      subtitle: "How IUL participates during consistent upward market trends.",
      years: [
        {
          year: "Year 1",
          marketReturn: 12,
          iulCredited: 10,
          marketBalance: 112000,
          iulBalance: 110000,
          note: "Solid market year (+12%). IUL captures near-full upside (+10%).",
        },
        {
          year: "Year 2",
          marketReturn: 8,
          iulCredited: 8,
          marketBalance: 120960,
          iulBalance: 118800,
          note: "Moderate gain (+8%). IUL captures full +8% return.",
        },
        {
          year: "Year 3",
          marketReturn: 16,
          iulCredited: 10,
          marketBalance: 140313,
          iulBalance: 130680,
          note: "Strong market year (+16%). IUL credits +10% cap.",
        },
        {
          year: "Year 4",
          marketReturn: 7,
          iulCredited: 7,
          marketBalance: 150134,
          iulBalance: 139827,
          note: "Consistent steady growth across both strategies with zero market sleep loss.",
        },
      ],
    },
  };

  const current = scenarios[activeScenario];
  const lastYear = current.years[current.years.length - 1];

  return (
    <section className="py-24 px-6 border-t border-border/60 bg-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase border border-primary/20">
            <Lock className="w-3.5 h-3.5 text-primary" />
            The Cap & Floor Mechanism
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            How The 0% Floor Outperforms <span className="text-primary">Volatility</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            When you lose 30% in the market, you need a 43% gain just to get back to zero. See how an IUL with a 0% floor and index cap protects and compounds a hypothetical $100,000.
          </p>
        </div>

        {/* Interactive Scenario Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {(
            [
              { key: "cycle", label: "Market Volatility Cycle" },
              { key: "crash", label: "Severe Market Crash" },
              { key: "bull", label: "Steady Expansion" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveScenario(tab.key)}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                activeScenario === tab.key
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                  : "bg-accent/40 border border-border/80 text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Simulator Comparison Container */}
        <div className="bg-accent/20 border border-border/80 rounded-[2.5rem] p-6 sm:p-10 backdrop-blur-md shadow-2xl space-y-8">

          {/* Scenario Header Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">{current.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{current.subtitle}</p>
            </div>
            <div className="flex items-center gap-4 bg-background/60 border border-border/60 rounded-2xl px-5 py-3">
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Starting Balance</p>
                <p className="text-lg font-mono font-extrabold text-foreground">$100,000</p>
              </div>
            </div>
          </div>

          {/* Year-by-Year Comparison Table */}
          <div className="space-y-4">
            {current.years.map((y, idx) => (
              <div
                key={idx}
                className="bg-background/50 border border-border/60 rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:border-primary/40 transition-colors"
              >
                {/* Year Label */}
                <div className="md:col-span-2">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-0.5">
                    {y.year}
                  </span>
                  <span className="text-xs text-muted-foreground">Hypothetical</span>
                </div>

                {/* S&P 500 Direct Return & Balance */}
                <div className="md:col-span-3 bg-accent/20 border border-border/40 rounded-xl p-3 text-left">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">
                    Direct S&P 500 Market
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-sm font-extrabold ${
                        y.marketReturn >= 0 ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {y.marketReturn >= 0 ? `+${y.marketReturn}%` : `${y.marketReturn}%`}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      &rarr; ${y.marketBalance.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* IUL Return & Balance */}
                <div className="md:col-span-3 bg-primary/10 border border-primary/25 rounded-xl p-3 text-left">
                  <p className="text-[10px] uppercase font-extrabold text-primary tracking-wider mb-1">
                    IUL (0% Floor / 10% Cap)
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-extrabold text-primary">
                      {y.iulCredited > 0 ? `+${y.iulCredited}%` : "0% (Floor)"}
                    </span>
                    <span className="text-xs font-mono font-bold text-foreground">
                      &rarr; ${y.iulBalance.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Editorial Note */}
                <div className="md:col-span-4 text-xs text-muted-foreground leading-relaxed pl-1">
                  {y.note}
                </div>
              </div>
            ))}
          </div>

          {/* End of Scenario Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border/60">
            <div className="p-6 rounded-2xl bg-accent/30 border border-border/60">
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider block mb-1">
                Direct Market Outcome After 4 Years
              </span>
              <p className="text-3xl font-extrabold text-foreground font-mono">
                ${lastYear.marketBalance.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Net gain: ${(lastYear.marketBalance - 100000).toLocaleString()} (Subject to 100% ongoing market risk)
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-primary/15 border border-primary/30 shadow-lg">
              <span className="text-xs uppercase font-extrabold text-primary tracking-wider block mb-1">
                IUL Outcome After 4 Years (0% Floor)
              </span>
              <p className="text-3xl font-extrabold text-primary font-mono">
                ${lastYear.iulBalance.toLocaleString()}
              </p>
              <p className="text-xs text-foreground/80 font-medium mt-1">
                Net gain: +${(lastYear.iulBalance - 100000).toLocaleString()} (Protected from downside; policy charges apply)
              </p>
            </div>
          </div>

          {/* Regulatory Disclaimer */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-background/50 border border-border/40 text-[11px] text-muted-foreground leading-relaxed">
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p>
              <em>Hypothetical Illustration Only:</em> This model illustrates the mathematical mechanics of annual index caps and 0% floors versus direct market exposure on a $100,000 sum. Actual IUL policies include monthly deductions for cost of insurance, mortality charges, and administrative expenses. Caps and participation rates vary by carrier and contract. Consult a licensed agent for a customized illustration tailored to your age and health.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
