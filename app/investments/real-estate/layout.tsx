import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate Investment Strategies & Wealth Building",
  description:
    "Discover strategic real estate wealth building and partnership opportunities with Upgrade Financial Group to diversify your portfolio and protect your legacy.",
  openGraph: {
    title: "Real Estate Wealth Strategies | Upgrade Financial Group",
    description:
      "Diversify your assets and expand your portfolio with strategic real estate wealth solutions and financial guidance.",
  },
};

export default function RealEstateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
