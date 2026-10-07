import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Final Expense & Burial Insurance",
  description:
    "Affordable final expense life insurance designed to cover funeral, cremation, and burial costs, protecting your family from unexpected financial burdens.",
  openGraph: {
    title: "Final Expense Insurance | Upgrade Financial Group",
    description:
      "Simplified-issue burial insurance with no medical exam requirements for qualifying seniors and families.",
  },
};

export default function FinalExpenseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
