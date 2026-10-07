import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Credit Restoration Assessment",
  description:
    "Request a free credit profile evaluation and restoration consultation with Upgrade Financial Group's partner network to resolve negative items and improve your score.",
  openGraph: {
    title: "Free Credit Restoration Assessment | Upgrade Financial Group",
    description:
      "Start repairing your credit score. Request a personalized evaluation to dispute errors and rebuild credit health.",
  },
};

export default function CreditRepairFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
