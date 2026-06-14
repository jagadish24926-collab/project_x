import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Privacy Policy | Oz Luxury Fashion",
  description: "Read our privacy guidelines. Learn how Oz ensures secure local transactions and coordinates white-glove shipping safely.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black pb-20 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-8 text-neutral-400 text-xs font-light leading-relaxed">
        <h1 className="font-serif text-3xl font-light text-white tracking-wide border-b border-neutral-900 pb-4">
          Privacy Policy
        </h1>
        <p className="text-neutral-500 italic">Last updated: June 11, 2026</p>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">1. Information We Collect</h2>
          <p>We collect personal information necessary to deliver boutique fashion orders: your name, phone number, email, and shipping address. For logistics, we share coordinates with our concierge riders inside Hyderabad.</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">2. Payment Security</h2>
          <p>Online transactions on Oz are routed through certified payment processing gateways (e.g. Razorpay). We do not record or store card numbers or banking auth keys on our servers.</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">3. Sharing Information</h2>
          <p>We disclose order parameters and delivery addresses only to our partner boutiques (to package your orders) and assigned concierge riders (to route deliveries). We do not rent or sell list registries to third-party ad networks.</p>
        </section>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
