import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Terms & Conditions | Oz Luxury Fashion",
  description: "Review our boutique services contract, return guidelines, and OTP courier delivery requirements.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black pb-20 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-8 text-neutral-400 text-xs font-light leading-relaxed">
        <h1 className="font-serif text-3xl font-light text-white tracking-wide border-b border-neutral-900 pb-4">
          Terms & Conditions
        </h1>
        <p className="text-neutral-500 italic">Last updated: June 11, 2026</p>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">1. Hyperlocal Delivery Contract</h2>
          <p>Oz connects customers with local fashion boutiques in Hyderabad. Orders are subject to store availability and dispatch capacity. The estimated 3-hour courier timeline is subject to weather conditions and traffic.</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">2. OTP Verification</h2>
          <p>For security, you must provide the 4-digit verification passcode generated in your order tracking dashboard to the concierge rider upon drop-off. Orders cannot be handed over without a valid OTP check.</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">3. Return Policies</h2>
          <p>Returns must be requested within 7 days of delivery. Items must be unworn, in original luxury garment packaging, and with holographic boutique tags unbroken.</p>
        </section>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
