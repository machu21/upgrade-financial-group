import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Term Life Insurance Quote Calculator & Request",
  description:
    "Compare 10 to 30-year term life insurance coverage options with living benefits. Get personalized quotes from top-rated carriers with Upgrade Financial Group.",
  openGraph: {
    title: "Term Life Insurance Quote Calculator | Upgrade Financial Group",
    description:
      "Affordable term life insurance quotes featuring living benefits protection for critical, chronic, and terminal illnesses.",
  },
};

export default function TermLifeFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
