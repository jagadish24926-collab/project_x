"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { Sparkles, Mail, Phone, MapPin, Send, Check } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMsg("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-12">
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} />
            Concierge Support
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-wide">Contact Oz</h1>
          <p className="text-neutral-500 text-xs font-light tracking-wider">Reach our concierge desk or request store partnership details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Info Panels */}
          <div className="space-y-6 text-xs font-light text-neutral-450 leading-relaxed">
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-4">
              <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">Oz Concierge Desk</h2>
              <p>For questions regarding active orders, size custom-fittings, or delivery tracking, contact our service helpline.</p>
              
              <div className="space-y-3.5 text-neutral-400">
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-gold" />
                  <span>+91 98765 43210 (Mon - Sun, 10 AM - 8 PM)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={14} className="text-gold" />
                  <span>concierge@oz.luxury</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-gold mt-0.5" />
                  <span>
                    Jubilee Hills Road No. 36, Plot 42,<br />
                    Hyderabad, Telangana 500033
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-3">
              <h2 className="font-serif text-lg font-light text-white uppercase tracking-wider">Boutique Partnerships</h2>
              <p>
                Are you a local clothing designer or boutique owner in Hyderabad? Join Oz to offer same-day delivery to your clients. Email us at <strong className="text-white">partnerships@oz.luxury</strong> with catalog portfolios.
              </p>
            </div>
          </div>

          {/* Form Panel */}
          <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-white">Send Message</h2>
            
            {sent ? (
              <div className="bg-gold/5 border border-gold/25 rounded-2xl p-6 text-center space-y-3">
                <Check size={28} className="text-gold mx-auto" />
                <p className="text-xs text-neutral-400">Message sent successfully! Our concierge team will reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vikram Reddy"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. vikram@example.com"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Express your queries here..."
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2.5 px-3 focus:outline-none focus:border-gold resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-widest py-3.5 rounded-full flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send size={11} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
