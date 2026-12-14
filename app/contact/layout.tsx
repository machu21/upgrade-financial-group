import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us | Speak With An Independent Advisor",
  description:
    `Contact Upgrade Financial Group. Call or text (SMS) (714) 854-3451, (714) 930-3996, or (714) 930-3962, or email ${CONTACT_EMAIL} to speak with an independent life insurance and living benefits specialist.`,
  openGraph: {
    title: "Contact Upgrade Financial Group | Free Consultation",
    description:
      "Connect with licensed insurance advisors for free consultations on living benefits, IUL policies, and retirement protection.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
