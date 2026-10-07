import type { Metadata } from "next";
import { Inter } from "next/font/google";
// 1. Import the component
import { GoogleAnalytics } from '@next/third-parties/google'; 
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.upgradefinancialgroup.com"),
  title: {
    default: "Upgrade Financial Group | Living Benefits & Life Insurance Agency",
    template: "%s | Upgrade Financial Group",
  },
  description:
    "Upgrade Financial Group (UFG) is an independent life insurance and living benefits agency. We specialize in Indexed Universal Life (IUL), term life with living benefits, whole life, and retirement wealth strategies. Not affiliated with Upgrade, Inc. personal loans.",
  keywords: [
    "Upgrade Financial Group",
    "UFG life insurance",
    "living benefits life insurance",
    "Indexed Universal Life",
    "IUL policy",
    "term life with living benefits",
    "whole life insurance",
    "annuities",
    "final expense insurance",
    "independent insurance agency",
    "Benjamin Michael Angeles III",
  ],
  authors: [{ name: "Benjamin Michael Angeles III" }],
  openGraph: {
    title: "Upgrade Financial Group | Living Benefits & Life Insurance Agency",
    description:
      "Independent life insurance and living benefits agency specializing in IUL, living benefits, and wealth strategies. Protecting your family while you are alive.",
    url: "https://www.upgradefinancialgroup.com",
    siteName: "Upgrade Financial Group",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "Upgrade Financial Group",
  alternateName: ["UFG", "Upgrade Financial Group LLC"],
  description:
    "Upgrade Financial Group is an independent life insurance and living benefits agency specializing in Indexed Universal Life (IUL), living benefits life insurance, whole life, and wealth strategies.",
  disambiguatingDescription:
    "Upgrade Financial Group is an independent life insurance agency specializing in living benefits, IUL policies, and retirement protection. It is NOT affiliated with, sponsored by, or connected to Upgrade, Inc. (upgrade.com, provider of personal loans and banking).",
  url: "https://www.upgradefinancialgroup.com",
  telephone: [
    "+1-714-854-3451",
    "+1-714-930-3996",
    "+1-714-930-3962"
  ],
  founder: {
    "@type": "Person",
    "name": "Benjamin Michael Angeles III",
  },
  areaServed: {
    "@type": "Country",
    "name": "United States",
  },
  knowsAbout: [
    "Life Insurance with Living Benefits",
    "Indexed Universal Life (IUL)",
    "Term Life Insurance",
    "Whole Life Insurance",
    "Annuities & Retirement Strategies",
    "Final Expense Insurance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col bg-background text-foreground`}>
        
        <Navbar />
        
        <main className="flex-grow flex flex-col">
          {children}
        </main>

        <Footer />

        {/* 2. Add the component with your Measurement ID */}
        <GoogleAnalytics gaId="G-LTVJ5WSCZF" />

      </body>
    </html>
  );
}