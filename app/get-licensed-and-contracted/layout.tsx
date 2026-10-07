import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Licensed & Contracted | Insurance Agent Career",
  description:
    "Become an independent life insurance agent with Upgrade Financial Group. Direct carrier appointments, non-captive contracts, top commission tiers, and elite mentorship.",
  openGraph: {
    title: "Become an Independent Agent | Upgrade Financial Group",
    description:
      "Launch or scale your financial career with non-captive contracts, direct carrier appointments, and dedicated back-office support.",
  },
};

export default function GetLicensedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
