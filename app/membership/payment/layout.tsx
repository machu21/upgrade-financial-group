import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Membership Checkout & State Selection",
  description:
    "Complete your Upgrade Financial Group agent membership enrollment. Select your licensed coverage states and activate automated lead pipeline systems.",
  openGraph: {
    title: "Secure Membership Checkout | Upgrade Financial Group",
    description:
      "Activate your agent membership, lock in exclusive sales territories, and access automated lead workflows.",
  },
};

export default function MembershipPaymentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
