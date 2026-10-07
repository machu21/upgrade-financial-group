import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fixed & Indexed Annuities | Guaranteed Retirement Income",
  description:
    "Protect your retirement nest egg from stock market downturns. Secure guaranteed lifetime income streams and tax-deferred growth with fixed and indexed annuities.",
  openGraph: {
    title: "Retirement Annuities | Upgrade Financial Group",
    description:
      "Guaranteed lifetime income, 0% market risk floors, and principal preservation strategies for retirees and pre-retirees.",
  },
};

export default function AnnuityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
