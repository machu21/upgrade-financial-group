import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Whole Life Insurance | Guaranteed Permanent Protection",
  description:
    "Permanent life insurance with guaranteed lifelong coverage, fixed level premiums, and guaranteed cash value growth from top-tier A-rated carriers.",
  openGraph: {
    title: "Whole Life Insurance | Upgrade Financial Group",
    description:
      "Guaranteed lifetime protection, fixed premiums that never increase, and reliable cash value growth for lifelong security.",
  },
};

export default function WholeLifeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
