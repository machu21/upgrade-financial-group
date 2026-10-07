import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Financial Protection Assessment & Quote",
  description:
    "Complete our quick qualification quiz to receive customized life insurance and living benefits recommendations from top-rated carriers.",
  openGraph: {
    title: "Free Insurance Quote & Assessment | Upgrade Financial Group",
    description:
      "Find the right coverage at competitive rates with a personalized policy illustration and consultation.",
  },
};

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
