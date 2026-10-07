import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategic Partners & Carrier Alliances",
  description:
    "Explore Upgrade Financial Group's trusted network of A-rated insurance carriers and financial wellness partners dedicated to protecting and building family wealth.",
  openGraph: {
    title: "Strategic Partners & Alliances | Upgrade Financial Group",
    description:
      "Connecting clients and agents with top-rated insurance providers and financial partners for comprehensive wealth protection.",
  },
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
