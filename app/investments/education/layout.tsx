import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education & Healthcare Career Investments | Aberdeen Institute Alliance",
  description:
    "Invest in your highest-yield asset: specialized vocational education. Partner with Aberdeen Institute & Upgrade Financial Group for 12-month LVN nursing training, career mobility, and tuition financing solutions.",
  openGraph: {
    title: "Education Investments & Healthcare Careers | Upgrade Financial Group",
    description:
      "Accelerate your earning potential with Aberdeen Institute's accredited vocational nursing program and strategic tuition planning.",
  },
};

export default function EducationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
