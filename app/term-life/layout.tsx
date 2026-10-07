import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Term Life Insurance with Living Benefits",
  description:
    "Secure affordable term life insurance with living benefits. Protect your mortgage, income, and family with multi-carrier quotes for 10, 20, or 30-year terms.",
  openGraph: {
    title: "Term Life Insurance with Living Benefits | Upgrade Financial Group",
    description:
      "Affordable term life insurance that protects you while you live and covers your family if you pass. Compare A-rated carriers.",
  },
};

export default function TermLifeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
