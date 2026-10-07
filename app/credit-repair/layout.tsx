import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Credit Restoration & Score Improvement Services",
  description:
    "Repair and rebuild your credit score with Upgrade Financial Group's trusted partner network. Thorough credit analysis, inaccurate item disputes, and personalized restoration plans.",
  openGraph: {
    title: "Credit Repair & Restoration | Upgrade Financial Group",
    description:
      "Comprehensive credit dispute analysis and score restoration strategies to unlock better financing, insurance rates, and financial freedom.",
  },
};

export default function CreditRepairLayout({ children }: { children: React.ReactNode }) {
  return children;
}
