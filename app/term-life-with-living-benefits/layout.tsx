import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Term Life With Living Benefits | Coverage While You Live",
  description:
    "Learn how term life with living benefits allows you to access up to 80%–100% of your policy if diagnosed with a critical, chronic, or terminal illness.",
  openGraph: {
    title: "Term Life With Living Benefits | Upgrade Financial Group",
    description:
      "Modern term life insurance policies with accelerated living benefits riders for illness, cancer, stroke, and injury.",
  },
};

export default function TermLivingBenefitsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
