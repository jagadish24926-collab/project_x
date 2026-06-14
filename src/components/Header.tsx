"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ShoppingBag, Heart, Search, User, Shield, Menu, X, MapPin, ChevronDown, Store, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, currentUser, switchUserRole, searchQuery, setSearchQuery } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [categorySelect, setCategorySelect] = useState("All Categories");

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const toggleRole = () => {
    if (!currentUser) return;
    const newRole = currentUser.role === "Admin" ? "Customer" : "Admin";
    switchUserRole(newRole);
    if (newRole === "Admin") {
      router.push("/admin");
    } else {
      router.push("/");
    }
  };

  return (
    <>
      {/* Dev Mode Banner (Kept for testing/role switching) */}
      <div className="bg-[#111] border-b border-neutral-800 text-[10px] py-1 px-4 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-1 text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Oz Dev Controls</span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-300 font-medium">Role: {currentUser?.name} ({currentUser?.role})</span>
        </div>
        <button
          onClick={toggleRole}
          className="flex items-center gap-1 text-[#e5b842] hover:text-white transition-colors font-medium border border-[#e5b842]/30 hover:border-white px-1.5 py-0.5 rounded text-[9px] bg-black/40"
        >
          <Shield size={9} />
          Switch to {currentUser?.role === "Admin" ? "Customer View" : "Admin View"}
        </button>
      </div>

      {/* Main E-commerce Header (Matching Picture) */}
      <header className="w-full bg-black text-white border-b border-neutral-900 sticky top-0 z-40">
        
        {/* ROW 1: Location, Logo, and User Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between border-b border-neutral-900">
          
          {/* Location Info (Left) */}
          <div className="hidden md:flex items-center gap-2 text-xs text-neutral-300">
            <MapPin size={16} className="text-[#e5b842]" />
            <div className="flex flex-col text-[11px] leading-tight">
              <span className="text-neutral-500 text-[9px]">Deliver to</span>
              <span className="font-semibold text-neutral-200">Hyderabad, TS -</span>
            </div>
          </div>

          {/* Logo (Center) */}
          <div className="flex-1 md:flex-none flex justify-start md:justify-center">
            <Link href="/" className="group flex items-center gap-1">
              <span className="font-serif text-3xl font-light tracking-[0.2em] text-white">
                O<span className="text-[#e5b842]">z</span>
              </span>
            </Link>
          </div>

          {/* Action Icons (Right) */}
          <div className="flex items-center space-x-6 text-neutral-300">
            {/* User Profile / Login */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="hover:text-[#e5b842] transition-colors flex flex-col items-center text-center group"
              >
                <User size={20} strokeWidth={1.5} />
                <span className="text-[10px] mt-0.5 tracking-wider font-light">Login / Signup</span>
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-3 w-48 bg-neutral-950 border border-neutral-900 rounded-xl overflow-hidden shadow-2xl z-50 text-[10px] uppercase tracking-wider font-light"
                    onMouseLeave={() => setProfileDropdownOpen(false)}
                  >
                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-900 hover:text-[#e5b842] text-neutral-300 border-b border-neutral-900/50">
                      <UserCheck size={12} className="text-[#e5b842]" />
                      <span>User Dashboard</span>
                    </Link>
                    <Link href="/store-dashboard" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-900 hover:text-[#e5b842] text-neutral-300 border-b border-neutral-900/50">
                      <Store size={12} className="text-[#e5b842]" />
                      <span>Boutique Owner</span>
                    </Link>
                    {currentUser?.role === "Admin" && (
                      <Link href="/admin" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-900 hover:text-[#e5b842] text-[#e5b842] border-b border-neutral-900/50">
                        <Shield size={12} />
                        <span>Admin Control</span>
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link href="/wishlist" className="hover:text-[#e5b842] transition-colors flex flex-col items-center group relative">
              <Heart size={20} strokeWidth={1.5} />
              <span className="text-[10px] mt-0.5 tracking-wider font-light">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 right-1 bg-[#e5b842] text-black font-bold text-[8px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="hover:text-[#e5b842] transition-colors flex flex-col items-center group relative">
              <div className="relative">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#e5b842] text-black font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </div>
              <span className="text-[10px] mt-0.5 tracking-wider font-light">Cart</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-neutral-300 hover:text-[#e5b842] p-1"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ROW 2: Search Bar Row (Centered on desktop) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 hidden md:block">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center bg-white rounded-md overflow-hidden shadow-md">
            {/* Category Select inside search */}
            <div className="relative flex items-center pl-4 border-r border-neutral-200">
              <select 
                value={categorySelect}
                onChange={(e) => setCategorySelect(e.target.value)}
                className="bg-transparent border-0 text-xs text-neutral-600 focus:outline-none focus:ring-0 py-2.5 pr-8 pl-1 font-light cursor-pointer appearance-none"
              >
                <option>All Categories</option>
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
                <option>Ethnic Wear</option>
                <option>Footwear</option>
                <option>Accessories</option>
              </select>
              <ChevronDown size={12} className="absolute right-3.5 text-neutral-400 pointer-events-none" />
            </div>

            {/* Input Search */}
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 text-neutral-800 placeholder-neutral-400 text-xs focus:outline-none focus:ring-0 py-2 px-4 font-light"
            />

            {/* Gold Search Button */}
            <button 
              type="submit" 
              className="bg-[#e5b842] hover:bg-[#cfa53b] text-neutral-900 px-6 py-3 transition-colors flex items-center justify-center"
            >
              <Search size={16} strokeWidth={2.5} />
            </button>
          </form>
        </div>

        {/* ROW 3: Sub Navigation Links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-900 hidden md:block">
          <nav className="flex items-center justify-center space-x-8 py-2.5 text-[11px] font-normal uppercase tracking-wider text-neutral-300">
            <Link href="/shop?gender=Men" className="hover:text-[#e5b842] transition-colors">Men</Link>
            <Link href="/shop?gender=Women" className="hover:text-[#e5b842] transition-colors">Women</Link>
            <Link href="/shop?category=Kids+Fashion" className="hover:text-[#e5b842] transition-colors">Kids</Link>
            <Link href="/shop?category=Ethnic+Wear" className="hover:text-[#e5b842] transition-colors">Ethnic Wear</Link>
            <Link href="/shop?category=Footwear" className="hover:text-[#e5b842] transition-colors">Footwear</Link>
            <Link href="/shop?category=Accessories" className="hover:text-[#e5b842] transition-colors">Accessories</Link>
            <Link href="/shop?filter=newArrival" className="hover:text-[#e5b842] transition-colors">New Arrivals</Link>
            <Link href="/stores" className="hover:text-[#e5b842] transition-colors">Brands</Link>
            <Link href="/shop?filter=discount" className="hover:text-[#e5b842] transition-colors">Offers</Link>
          </nav>
        </div>

        {/* Mobile Search & Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-900 bg-neutral-950 px-4 py-4 space-y-4"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center bg-white rounded-md overflow-hidden">
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 text-neutral-800 placeholder-neutral-400 text-xs py-2 px-3 focus:outline-none"
                />
                <button type="submit" className="bg-[#e5b842] text-neutral-900 px-4 py-2">
                  <Search size={14} />
                </button>
              </form>

              <nav className="flex flex-col space-y-2.5 text-xs uppercase tracking-widest text-neutral-300">
                <Link href="/shop?gender=Men" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Men</Link>
                <Link href="/shop?gender=Women" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Women</Link>
                <Link href="/shop?category=Kids+Fashion" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Kids</Link>
                <Link href="/shop?category=Ethnic+Wear" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Ethnic Wear</Link>
                <Link href="/shop?category=Footwear" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Footwear</Link>
                <Link href="/shop?category=Accessories" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">Accessories</Link>
                <Link href="/shop?filter=newArrival" onClick={() => setMobileMenuOpen(false)} className="py-1.5 border-b border-neutral-900">New Arrivals</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
