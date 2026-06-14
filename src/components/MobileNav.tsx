"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Home, Compass, Heart, ShoppingBag, Shield } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();
  const { cart, wishlist, currentUser } = useApp();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-t border-neutral-900 px-4 py-2 flex justify-around items-center">
      {/* Home */}
      <Link
        href="/"
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
          pathname === "/" ? "text-gold" : "text-neutral-400 hover:text-white"
        }`}
      >
        <Home size={18} strokeWidth={1.5} />
        <span className="text-[9px] tracking-wider uppercase font-light">Home</span>
      </Link>

      {/* Explore */}
      <Link
        href="/shop"
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
          pathname === "/shop" ? "text-gold" : "text-neutral-400 hover:text-white"
        }`}
      >
        <Compass size={18} strokeWidth={1.5} />
        <span className="text-[9px] tracking-wider uppercase font-light">Shop</span>
      </Link>

      {/* Wishlist */}
      <Link
        href="/wishlist"
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors relative ${
          pathname === "/wishlist" ? "text-gold" : "text-neutral-400 hover:text-white"
        }`}
      >
        <Heart size={18} strokeWidth={1.5} />
        {wishlistCount > 0 && (
          <span className="absolute top-1 right-2 bg-gold text-black font-semibold text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
        <span className="text-[9px] tracking-wider uppercase font-light">Wishlist</span>
      </Link>

      {/* Cart */}
      <Link
        href="/cart"
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors relative ${
          pathname === "/cart" ? "text-gold" : "text-neutral-400 hover:text-white"
        }`}
      >
        <ShoppingBag size={18} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute top-1 right-1.5 bg-white text-black font-bold text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span className="text-[9px] tracking-wider uppercase font-light">Cart</span>
      </Link>

      {/* Admin Panel (if Admin) or Profile */}
      {currentUser?.role === "Admin" ? (
        <Link
          href="/admin"
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            pathname?.startsWith("/admin") ? "text-gold" : "text-neutral-400 hover:text-gold"
          }`}
        >
          <Shield size={18} strokeWidth={1.5} />
          <span className="text-[9px] tracking-wider uppercase font-bold">Admin</span>
        </Link>
      ) : (
        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-1 p-1.5 transition-colors ${
            pathname?.startsWith("/dashboard") ? "text-gold" : "text-neutral-400 hover:text-white"
          }`}
        >
          <Home size={18} strokeWidth={1.5} />
          <span className="text-[9px] tracking-wider uppercase font-light">Profile</span>
        </Link>
      )}
    </div>
  );
}
