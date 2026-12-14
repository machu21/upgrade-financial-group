
"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, CONTACT_PHONES } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="relative z-10 bg-background pt-20 pb-8 border-t border-border/40 overflow-hidden">

      {/* Subtle background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Top Grid Section (Exactly 3 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-20">

          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
              <Image
                src="/images/main-logo.png"
                alt="Upgrade Financial Group"
                width={300}
                height={80}
                className="object-contain h-14 md:h-16 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground/80 leading-relaxed pr-4">
              Upgrade Financial Group connects you with independently licensed insurance professionals
who specialize in living benefits life insurance — helping protect your family for life today
and tomorrow.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-6 lg:pl-12">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Free Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-6 lg:pl-8">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-foreground uppercase tracking-widest">Contact Us</h4>
              <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Call &amp; SMS Capable
              </span>
            </div>

            <p className="text-xs text-muted-foreground -mt-3 leading-relaxed">
              All direct lines accept both voice calls and SMS text messages:
            </p>

            <ul className="space-y-3">
              {CONTACT_PHONES.map((phone, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-accent/20 border border-border/50 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-accent/40 border border-border/50 flex items-center justify-center">
                      <Phone className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <a
                        href={phone.telHref}
                        className="text-xs sm:text-sm font-bold text-foreground hover:text-primary transition-colors block truncate"
                      >
                        {phone.display}
                      </a>
                      <span className="text-[10px] text-muted-foreground">{phone.label}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={phone.telHref}
                      className="px-2 py-1 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground text-[11px] font-semibold transition-all"
                      title={`Call ${phone.display}`}
                    >
                      Call
                    </a>
                    <a
                      href={phone.smsHref}
                      className="px-2 py-1 rounded-lg bg-accent hover:bg-accent/80 text-foreground text-[11px] font-semibold border border-border hover:border-primary/40 transition-all flex items-center gap-1"
                      title={`Send SMS to ${phone.display}`}
                    >
                      <MessageSquare className="w-2.5 h-2.5 text-primary" />
                      Text
                    </a>
                  </div>
                </li>
              ))}
              <li>
                <a href={CONTACT_EMAIL_HREF} className="flex items-center gap-4 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-accent/30 border border-border/50 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <span className="break-all group-hover:translate-x-1 transition-transform duration-300">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="w-10 h-10 shrink-0 rounded-full bg-accent/30 border border-border/50 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                Serving Families <br />Across USA
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* LEGAL DISCLOSURE SECTION */}
        <div className="mb-8 max-w-7xl mx-auto text-center md:text-left space-y-2">
          <p className="text-[11px] md:text-xs leading-relaxed text-muted-foreground/50 font-normal italic">
            Upgrade Financial Group is a marketing name, not a licensed insurance agency. The 
            professionals affiliated with Upgrade Financial Group are independently licensed insurance 
            agents and independent contractors, individually licensed and appointed with the carriers 
            referenced on this site. They are not employees of Upgrade Financial Group, and Upgrade 
            Financial Group does not itself sell, underwrite, or service insurance products.
          </p>
          <p className="text-[11px] md:text-xs leading-relaxed text-muted-foreground/45 font-normal italic">
            Upgrade Financial Group is an independent life insurance and living benefits marketing organization and is not affiliated with, sponsored by, or connected to Upgrade, Inc. (upgrade.com) or its banking, personal loan, or credit card services.
          </p>
        </div>

        {/* Bottom Section: Privacy Policy & Copyright */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 text-center md:text-left border-t border-border/10 pt-6">
          <p className="text-xs font-medium text-muted-foreground/60 shrink-0">
            © {new Date().getFullYear()} Upgrade Financial Group. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

