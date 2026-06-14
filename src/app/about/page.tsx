import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { Sparkles, MapPin, ShieldCheck, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Oz Hyperlocal Luxury Fashion",
  description: "Learn more about the genesis, vision, and technology behind Oz. Connecting Hyderabad's elite designers with same-day express white-glove deliveries.",
  keywords: "Oz startup, Jubilee Hills boutiques, local fashion marketplace, same day shipping, Hyderabad fashion story",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black pb-20 md:pb-0">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-12">
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} />
            Our Story
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-wide">About Oz Fashion</h1>
          <p className="text-neutral-500 text-xs font-light tracking-wider">Redefining local commerce for Hyderabad's premium fashion circle.</p>
        </div>

        {/* Brand story details */}
        <div className="space-y-8 text-neutral-400 text-xs font-light leading-relaxed">
          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 space-y-4">
            <h2 className="font-serif text-xl font-light text-white uppercase tracking-wide">The Genesis</h2>
            <p>
              Founded in 2026, **Oz** was born from a simple observation: Hyderabad's fashion landscape is rich with independent designer boutiques, master tailors, and luxury ethnic wear ateliers. Yet, connecting with these creators online remained fragmented, and the convenience of rapid same-day shipping was restricted to generic mass-market platforms.
            </p>
            <p>
              We built Oz to bridge this gap. We partner directly with verified boutiques across Road No. 36 Jubilee Hills, Banjara Hills, and Gachibowli, cataloging their limited-run designs and bespoke items on a unified luxury storefront.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl space-y-3">
              <MapPin size={20} className="text-gold mx-auto" />
              <h3 className="text-[10px] uppercase tracking-wider font-semibold text-white">Hyperlocal Focus</h3>
              <p className="text-[10px] text-neutral-500">Exclusively serving Hyderabad's fashion ecosystem.</p>
            </div>
            <div className="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl space-y-3">
              <ShieldCheck size={20} className="text-gold mx-auto" />
              <h3 className="text-[10px] uppercase tracking-wider font-semibold text-white">Authenticity Seal</h3>
              <p className="text-[10px] text-neutral-500">Holographically sealed packages directly from boutiques.</p>
            </div>
            <div className="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl space-y-3">
              <Clock size={20} className="text-gold mx-auto" />
              <h3 className="text-[10px] uppercase tracking-wider font-semibold text-white">3-Hour Concierge</h3>
              <p className="text-[10px] text-neutral-500">White-glove courier hand-carried deliveries.</p>
            </div>
          </div>

          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 space-y-4">
            <h2 className="font-serif text-xl font-light text-white uppercase tracking-wide">Our Vision</h2>
            <p>
              We believe the future of retail is local and instantaneous. By providing independent boutiques with state-of-the-art cataloging tools, logistics coordination, and direct payment solutions, we preserve the distinct flavor of local design while meeting the digital expectations of modern shoppers.
            </p>
            <p>
              Whether you are ordering an intricate raw silk bridal lehenga for a sangeet, or a hand-tailored linen resort coordinates set, Oz delivers premium quality without the weeks-long lead times.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
