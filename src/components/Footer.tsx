"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-neutral-900 text-neutral-400 text-xs font-light tracking-wide mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand & About */}
          <div className="space-y-4">
            <Link href="/" className="group flex flex-col">
              <span className="font-serif text-2xl font-light tracking-[0.2em] text-white">
                O<span className="text-gold">Z</span>
              </span>
              <span className="text-[6px] tracking-[0.6em] text-neutral-600 uppercase">
                HYDERABAD
              </span>
            </Link>
            <p className="text-neutral-500 leading-relaxed font-light mt-4">
              Connecting Hyderabad's elite fashion enthusiasts with premier local boutiques. Same-day luxury delivery, hand-delivered directly to your doorstep.
            </p>
          </div>

          {/* Quick Shop Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.2em] font-medium text-[10px]">Collections</h4>
            <ul className="space-y-2.5 font-light text-neutral-500">
              <li>
                <Link href="/shop?gender=Women" className="hover:text-gold transition-colors flex items-center gap-1 group">
                  Women's Designer Wear <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=Men" className="hover:text-gold transition-colors flex items-center gap-1 group">
                  Men's Tailored Fashion <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Ethnic+Wear" className="hover:text-gold transition-colors flex items-center gap-1 group">
                  Hyderabadi Ethnic & Zari <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Footwear" className="hover:text-gold transition-colors flex items-center gap-1 group">
                  Premium Leather Footwear <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.2em] font-medium text-[10px]">Company</h4>
            <ul className="space-y-2.5 font-light text-neutral-500">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Hyperlocal Contact */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-[0.2em] font-medium text-[10px]">Headquarters</h4>
            <ul className="space-y-3.5 text-neutral-500 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <span>
                  Jubilee Hills, Road No. 36,<br />
                  Hyderabad, Telangana 500033
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <span>+91 98765 43210 (10 AM - 8 PM)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <span>concierge@oz.luxury</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 text-[10px] tracking-wider uppercase">
          <p>© {currentYear} Oz Luxury Fashion. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted for <span className="text-white font-medium">Hyderabad</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
