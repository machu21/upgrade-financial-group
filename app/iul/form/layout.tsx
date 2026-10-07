import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom IUL Illustration Calculator & Quote",
  description:
    "Calculate your Indexed Universal Life (IUL) cash value growth, tax-free retirement projections, and living benefits protection with Upgrade Financial Group.",
  openGraph: {
    title: "Custom IUL Illustration Calculator | Upgrade Financial Group",
    description:
      "Get a personalized IUL policy illustration detailing market-linked cash value growth, downside protection, and tax-free wealth distribution.",
  },
};

export default function IulFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
