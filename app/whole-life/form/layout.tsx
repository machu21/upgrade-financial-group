import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Whole Life Insurance Application & Rate Quote",
  description:
    "Request a personalized Whole Life Insurance quote. Guaranteed lifetime coverage, locked-in level premiums, and predictable cash value accumulation with Upgrade Financial Group.",
  openGraph: {
    title: "Whole Life Insurance Quote Application | Upgrade Financial Group",
    description:
      "Lock in permanent whole life insurance rates with guaranteed cash value accumulation and lifetime financial peace of mind.",
  },
};

export default function WholeLifeFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
