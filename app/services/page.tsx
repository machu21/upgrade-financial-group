import type { Metadata } from "next";
import { ServiceHero } from "@/components/service/ServiceHero";
import { LivingBenefits } from "@/components/service/LivingBenefits";
import { ComprehensiveServices } from "@/components/service/ComprehensiveServices";
import { WhoItsFor } from "@/components/service/WhoItsFor"; 
import { HowWeWork } from "@/components/service/HowWeWork";

export const metadata: Metadata = {
  title: "Life Insurance & Financial Services",
  description:
    "Explore living benefits life insurance, Indexed Universal Life (IUL), whole life, term life, final expense, and annuities from Upgrade Financial Group.",
  openGraph: {
    title: "Life Insurance & Financial Services | Upgrade Financial Group",
    description:
      "Modern living benefits, Indexed Universal Life, and generational wealth strategies tailored by independent insurance advisors.",
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_60%)] opacity-10 pointer-events-none" />

      <main className="flex-grow w-full relative z-10">
        <ServiceHero />
        <ComprehensiveServices />
        <LivingBenefits />
        <WhoItsFor />
        <HowWeWork />
      </main>
    </div>
  );
}