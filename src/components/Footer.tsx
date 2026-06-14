"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Subscribed successfully with: ${email}`);
      setEmail("");
    }
  };

  return (
    <footer className="bg-black text-neutral-400 text-xs font-light tracking-wide border-t border-neutral-900 mt-auto">
      
      {/* 1. Newsletter Banner (Stay In Style) */}
      <div className="border-b border-neutral-900 bg-[#070707] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest">Stay In Style</h4>
            <p className="text-neutral-500 text-xs font-light">Get the latest updates on new arrivals, offers and more.</p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex items-center max-w-md bg-neutral-900 border border-neutral-800 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-0 text-white placeholder-neutral-500 text-xs px-4 py-2.5 focus:outline-none focus:ring-0 w-64 md:w-80"
              required
            />
            <button
              type="submit"
              className="bg-[#e5b842] hover:bg-[#cfa53b] text-neutral-900 px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* 2. Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          
          {/* Column 1: Brand Info & Socials */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <Link href="/" className="group flex flex-col">
              <span className="font-serif text-3xl font-light tracking-[0.2em] text-white">
                O<span className="text-[#e5b842]">z</span>
              </span>
              <span className="text-[7px] tracking-[0.4em] text-neutral-600 uppercase mt-0.5">
                Your Style. Our Priority.
              </span>
            </Link>
            <div className="flex items-center space-x-4 pt-3 text-neutral-400">
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#e5b842] transition-colors" aria-label="Instagram">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#e5b842] transition-colors" aria-label="Facebook">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#e5b842] transition-colors" aria-label="Twitter">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              {/* Youtube */}
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#e5b842] transition-colors" aria-label="Youtube">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Shop Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.15em] font-semibold text-[10px]">Shop</h4>
            <ul className="space-y-2 text-neutral-500 font-light">
              <li><Link href="/shop?gender=Men" className="hover:text-[#e5b842] transition-colors">Men</Link></li>
              <li><Link href="/shop?gender=Women" className="hover:text-[#e5b842] transition-colors">Women</Link></li>
              <li><Link href="/shop?category=Kids+Fashion" className="hover:text-[#e5b842] transition-colors">Kids</Link></li>
              <li><Link href="/shop?category=Ethnic+Wear" className="hover:text-[#e5b842] transition-colors">Ethnic Wear</Link></li>
              <li><Link href="/shop?category=Footwear" className="hover:text-[#e5b842] transition-colors">Footwear</Link></li>
              <li><Link href="/shop?category=Accessories" className="hover:text-[#e5b842] transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Column 3: Help Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.15em] font-semibold text-[10px]">Help</h4>
            <ul className="space-y-2 text-neutral-500 font-light">
              <li><Link href="/contact" className="hover:text-[#e5b842] transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-[#e5b842] transition-colors">FAQs</Link></li>
              <li><Link href="/shipping" className="hover:text-[#e5b842] transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-[#e5b842] transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/tracking" className="hover:text-[#e5b842] transition-colors">Order Tracking</Link></li>
              <li><Link href="/size-guide" className="hover:text-[#e5b842] transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Column 4: About Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.15em] font-semibold text-[10px]">About</h4>
            <ul className="space-y-2 text-neutral-500 font-light">
              <li><Link href="/about" className="hover:text-[#e5b842] transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-[#e5b842] transition-colors">Careers</Link></li>
              <li><Link href="/stories" className="hover:text-[#e5b842] transition-colors">Our Stories</Link></li>
              <li><Link href="/privacy" className="hover:text-[#e5b842] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#e5b842] transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Column 5: App Badges */}
          <div className="space-y-4 col-span-1">
            <h4 className="text-white uppercase tracking-[0.15em] font-semibold text-[10px]">Download Our App</h4>
            <div className="flex flex-col gap-2">
              <a href="https://play.google.com" target="_blank" rel="noreferrer" className="block max-w-[125px]">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Get it on Google Play" 
                  className="w-full h-auto"
                />
              </a>
              <a href="https://apple.com" target="_blank" rel="noreferrer" className="block max-w-[125px]">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="Download on the App Store" 
                  className="w-full h-auto"
                />
              </a>
            </div>
          </div>

        </div>

        {/* 3. Bottom Row (Copyright) */}
        <div className="mt-16 pt-8 border-t border-neutral-900 flex justify-between items-center text-[#555] text-[10px] uppercase tracking-widest font-normal">
          <p>© 2026 Oz. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted for <span className="text-[#888] font-medium">Hyderabad</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
