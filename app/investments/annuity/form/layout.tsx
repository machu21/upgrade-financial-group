import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Annuity Rate Comparison & Retirement Income Calculator",
  description:
    "Compare fixed and indexed annuity rates and calculate guaranteed lifetime income distributions with Upgrade Financial Group.",
  openGraph: {
    title: "Annuity Rate Comparison Calculator | Upgrade Financial Group",
    description:
      "Protect your retirement savings against market risk. Request custom fixed and indexed annuity rate illustrations.",
  },
};

export default function AnnuityFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
