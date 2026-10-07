import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Membership & Lead Growth System",
  description:
    "Scale your insurance practice with Upgrade Financial Group. Exclusive high-intent lead flow, proprietary CRM automation, weekly conversion coaching, and territory protection.",
  openGraph: {
    title: "Agent Membership & Growth Platform | Upgrade Financial Group",
    description:
      "Empowering life insurance producers with verified leads, advanced automation systems, and elite sales mentorship.",
  },
};

export default function MembershipLayout({ children }: { children: React.ReactNode }) {
  return children;
}
