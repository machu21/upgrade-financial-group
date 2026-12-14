"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Phone, MessageSquare, Mail } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, CONTACT_PHONES } from "@/lib/contact";

export function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isInvestmentsOpen, setIsInvestmentsOpen] = useState(false);
  const [isPhoneMenuOpen, setIsPhoneMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleToggle = (e: any) => setNavVisible(e.detail);
    window.addEventListener("toggle-navbar", handleToggle);
    return () => window.removeEventListener("toggle-navbar", handleToggle);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-40 border-b transition-all duration-500 ease-in-out ${navVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      } ${scrolled ? "border-border/50 bg-black/80 backdrop-blur-md" : "border-transparent bg-transparent backdrop-blur-none"}`}>

      <div className="max-w-full mx-auto px-6 py-4 flex flex-col md:items-center relative">

        {/* Top Right Direct Phone & SMS Lines */}
        <div className="absolute top-1 md:top-2 right-6 z-50">
          <div className="relative group/phone flex items-center gap-1.5">
            <span className="text-[10px] md:text-[11px] font-medium text-muted-foreground hidden sm:inline">
              Call or Text (SMS):
            </span>
            <span className="text-[10px] md:text-[11px] font-medium text-muted-foreground sm:hidden">
              Call/SMS:
            </span>

            {/* Quick access numbers */}
            <div className="flex items-center gap-1.5 text-[10px] md:text-[11px] font-semibold">
              <a href="tel:7148543451" className="text-primary hover:underline" title="Call or Text Main Office (714) 854-3451">
                (714) 854-3451
              </a>
              <span className="text-muted-foreground/40 hidden md:inline">·</span>
              <a href="tel:7149303996" className="text-primary hover:underline hidden md:inline" title="Call or Text Benjamin (Founder): (714) 930-3996">
                (714) 930-3996
              </a>
              <span className="text-muted-foreground/40 hidden xl:inline">·</span>
              <a href="tel:7149303962" className="text-primary hover:underline hidden xl:inline" title="Call or Text CEO: (714) 930-3962">
                (714) 930-3962
              </a>
            </div>

            {/* Popover trigger button */}
            <button
              onClick={() => setIsPhoneMenuOpen(!isPhoneMenuOpen)}
              className="text-primary/70 hover:text-primary transition-colors p-0.5"
              aria-label="View all phone lines and SMS options"
              title="Click to view all lines & SMS options"
            >
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isPhoneMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Phone lines popover for detailed actions (Call / SMS) */}
            <div className={`absolute top-full right-0 mt-1.5 w-64 p-3 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-200 z-50 ${
              isPhoneMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none group-hover/phone:opacity-100 group-hover/phone:visible group-hover/phone:pointer-events-auto"
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-foreground">Direct Lines</span>
                <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">
                  Call &amp; SMS
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground mb-2 leading-tight">
                All lines accept both voice calls and SMS text messages:
              </p>
              <div className="space-y-1.5">
                {CONTACT_PHONES.map((phone, idx) => (
                  <div key={idx} className="flex items-center justify-between p-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-primary/40 transition-colors">
                    <div>
                      <span className="text-xs font-bold text-foreground block">{phone.display}</span>
                      <span className="text-[10px] text-muted-foreground block">{phone.label}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <a
                        href={phone.telHref}
                        className="px-2 py-0.5 rounded-lg bg-primary/20 hover:bg-primary text-primary hover:text-primary-foreground text-[10px] font-semibold transition-all"
                        title={`Call ${phone.display}`}
                      >
                        Call
                      </a>
                      <a
                        href={phone.smsHref}
                        className="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 text-foreground text-[10px] font-semibold transition-all"
                        title={`SMS ${phone.display}`}
                      >
                        SMS
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-white/10">
                <a
                  href={CONTACT_EMAIL_HREF}
                  className="flex items-center gap-2 p-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-primary/40 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate font-medium">{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden absolute left-6 top-1/2 -translate-y-1/2 text-foreground hover:text-primary transition-colors z-50"
        >
          {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>

        {/* Desktop CTA Button */}
        <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2">
          <Button asChild className="shadow-lg shadow-primary/20 rounded-xl font-bold bg-primary text-primary-foreground hover:brightness-110">
            <Link href="/contact">Become an agent</Link>
          </Button>
        </div>

        {/* Centered Logo */}
        <Link
          href="/"
          className="flex justify-center items-center hover:opacity-80 transition-opacity mb-0 md:mb-4"
        >
          <Image
            src="/images/main-logo.png"
            alt="Upgrade Financial Group"
            width={500}
            height={120}
            className="object-contain h-12 md:h-16 lg:h-20 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Home
          </Link>

          {/* DESKTOP DROPDOWN: Our Services */}
          <div className="relative group py-2">
            <Link
              href="/services"
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors"
            >
              Our Services
              <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
            </Link>

            {/* Services Dropdown Panel */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 w-64 flex flex-col">
                <Link href="/services#retirement" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Retirement Plans</Link>
                <Link href="/services#tax-free" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Tax-Free Retirement</Link>
                <Link href="/services#wealth" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Wealth Management</Link>
                <Link href="/services#legacy" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Legacy Creation</Link>
                <Link href="/services#college" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">College Funding</Link>
                <Link href="/services#child" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Child Protection</Link>
                <Link href="/services#estate" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Estate Planning</Link>
              </div>
            </div>
          </div>

          {/* DESKTOP DROPDOWN: Our Products */}
          <div className="relative group py-2">
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors cursor-pointer"
            >
              Our Products
              <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
            </button>

            {/* Products Dropdown Panel */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 w-64 flex flex-col">
                <Link href="/iul" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Indexed Universal Life</Link>
                <Link href="/whole-life" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Whole Life</Link>

                <Link href="/term-life" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Term Life</Link>
                <Link href="/term-life-with-living-benefits" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Term Life With Living Benefits</Link>


                {/* DESKTOP NESTED DROPDOWN: Investments */}
                <div className="relative group/invest">
                  <button className="w-full px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors flex items-center justify-between">
                    Investments
                    <ChevronDown className="w-4 h-4 -rotate-90 group-hover/invest:rotate-0 transition-transform duration-300" />
                  </button>

                  {/* Investments Sub-panel */}
                  <div className="absolute top-0 left-full pl-2 opacity-0 invisible group-hover/invest:opacity-100 group-hover/invest:visible transition-all duration-300">
                    <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 w-56 flex flex-col">
                      <Link href="/investments/annuity" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Annuity</Link>
                      <Link href="/investments/real-estate" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Real Estate</Link>
                      <Link href="/investments/education" className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-xl transition-colors">Education</Link>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            About Us
          </Link>
          <Link href="/get-licensed-and-contracted" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Get Licensed & Contracted
          </Link>
          <Link href="/partners" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Our Partners
          </Link>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl absolute w-full left-0 flex flex-col items-center py-6 gap-6 shadow-2xl animate-in slide-in-from-top-2 h-screen overflow-y-auto pb-32">

          {/* MOBILE DROPDOWN: Our Services */}
          <div className="w-full flex flex-col items-center px-6">
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="flex items-center gap-2 text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              Our Services
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isServicesOpen ? "rotate-180 text-primary" : ""}`} />
            </button>

            {/* Mobile Expandable Panel (Services) */}
            {isServicesOpen && (
              <div className="flex flex-col items-center gap-4 mt-4 bg-white/5 w-full py-4 rounded-2xl animate-in fade-in slide-in-from-top-2">
                <Link href="/services#retirement" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Retirement Plans</Link>
                <Link href="/services#tax-free" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Tax-Free Retirement</Link>
                <Link href="/services#wealth" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Wealth Management</Link>
                <Link href="/services#legacy" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Legacy Creation</Link>
                <Link href="/services#college" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">College Funding</Link>
                <Link href="/services#child" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Child Protection</Link>
                <Link href="/services#estate" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Estate Planning</Link>
              </div>
            )}
          </div>

          {/* MOBILE DROPDOWN: Our Products */}
          <div className="w-full flex flex-col items-center px-6">
            <button
              onClick={() => setIsProductsOpen(!isProductsOpen)}
              className="flex items-center gap-2 text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              Our Products
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isProductsOpen ? "rotate-180 text-primary" : ""}`} />
            </button>

            {/* Mobile Expandable Panel (Products) */}
            {isProductsOpen && (
              <div className="flex flex-col items-center gap-4 mt-4 bg-white/5 w-full py-4 rounded-2xl animate-in fade-in slide-in-from-top-2">
                <Link href="/iul" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Indexed Universal Life</Link>
                <Link href="/whole-life" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Whole Life</Link>
                <Link href="/term-life" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Term Life</Link>
                <Link href="/term-life-with-living-benefits" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Term Life With Living Benefits</Link>


                {/* MOBILE NESTED DROPDOWN: Investments */}
                <div className="w-full flex flex-col items-center mt-2">
                  <button
                    onClick={() => setIsInvestmentsOpen(!isInvestmentsOpen)}
                    className="flex items-center gap-2 text-base text-muted-foreground hover:text-primary transition-colors"
                  >
                    Investments
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isInvestmentsOpen ? "rotate-180 text-primary" : ""}`} />
                  </button>

                  {isInvestmentsOpen && (
                    <div className="flex flex-col items-center gap-4 mt-4 bg-black/20 w-[90%] py-4 rounded-xl animate-in fade-in slide-in-from-top-2">
                      <Link href="/investments/annuity" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Annuity</Link>
                      <Link href="/investments/real-estate" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Properties Real Estate</Link>
                      <Link href="/investments/education" onClick={() => setMobileMenuOpen(false)} className="text-base text-muted-foreground hover:text-primary">Education</Link>
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
            About Us
          </Link>
          <Link href="/get-licensed-and-contracted" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
            Get Licensed & Contracted
          </Link>
          <Link href="/partners" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
            Our Partners
          </Link>

          <Button asChild className="w-[80%] max-w-sm mt-4 shadow-lg shadow-primary/20 rounded-xl font-bold bg-primary text-primary-foreground py-6 text-lg">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>How to be an agent</Link>
          </Button>

          {/* Mobile Direct Lines Contact Box */}
          <div className="w-[80%] max-w-sm mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-foreground">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>Direct Lines (Call &amp; SMS)</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-tight">
              All numbers support voice calls &amp; SMS text messages:
            </p>
            <div className="flex flex-col gap-2">
              {CONTACT_PHONES.map((phone, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-left">
                    <span className="text-xs font-bold text-foreground block">{phone.display}</span>
                    <span className="text-[10px] text-muted-foreground">{phone.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={phone.telHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-primary/20 text-primary text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                    <a
                      href={phone.smsHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-white/10 text-foreground text-xs font-semibold hover:bg-white/20 transition-all flex items-center gap-1"
                    >
                      <MessageSquare className="w-3 h-3 text-primary" />
                      SMS
                    </a>
                  </div>
                </div>
              ))}
              <a
                href={CONTACT_EMAIL_HREF}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-primary/40 text-xs font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}