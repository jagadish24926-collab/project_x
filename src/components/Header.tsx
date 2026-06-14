"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ShoppingBag, Heart, Search, User, Shield, Menu, X, Clock, MapPin, ChevronDown, Store, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, currentUser, switchUserRole, searchQuery, setSearchQuery } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  
  // Dropdown states for Mega Menu
  const [activeMegaMenu, setActiveMegaMenu] = useState<"women" | "men" | "accessories" | null>(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
    setSearchOpen(false);
  };

  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    router.push(`/shop?search=${encodeURIComponent(term)}`);
    setSearchOpen(false);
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
      {/* Dev Mode Banner */}
      <div className="bg-neutral-900 border-b border-neutral-800 text-[11px] py-1.5 px-4 flex justify-between items-center z-50 sticky top-0">
        <div className="flex items-center gap-1.5 text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Oz Hyperlocal Mode</span>
          <span className="text-neutral-600">|</span>
          <MapPin size={10} className="text-gold" />
          <span className="text-neutral-300 font-medium">Hyderabad Delivery Active</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-neutral-400">Logged in as: <strong className="text-white">{currentUser?.name}</strong> ({currentUser?.role})</span>
          <button
            onClick={toggleRole}
            className="flex items-center gap-1 text-gold hover:text-white transition-colors font-medium border border-gold/30 hover:border-white px-2 py-0.5 rounded text-[10px] bg-black/40"
          >
            <Shield size={10} />
            Switch to {currentUser?.role === "Admin" ? "Customer View" : "Admin View"}
          </button>
        </div>
      </div>

      {/* Main Premium Header */}
      <header className="sticky top-[29px] z-40 w-full glass-panel border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="group flex flex-col items-center">
                <span className="font-serif text-3xl font-light tracking-[0.25em] text-white group-hover:text-gold transition-colors duration-300">
                  O<span className="text-gold">Z</span>
                </span>
                <span className="text-[7px] tracking-[0.6em] text-neutral-500 uppercase -mt-1 pl-[0.6em]">
                  HYDERABAD
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links (Pantaloons-inspired Categories) */}
            <nav className="hidden md:flex space-x-6 text-xs font-light uppercase tracking-[0.25em] h-full items-center select-none">
              
              {/* Women's Category with Mega Menu */}
              <div 
                className="relative h-full flex items-center cursor-pointer py-4"
                onMouseEnter={() => setActiveMegaMenu("women")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`hover:text-gold transition-colors flex items-center gap-0.5 ${activeMegaMenu === "women" ? "text-gold" : "text-neutral-300"}`}>
                  <span>Women</span>
                  <ChevronDown size={11} />
                </button>

                {activeMegaMenu === "women" && (
                  <div className="absolute top-20 left-0 w-[550px] bg-black border border-neutral-900 p-6 rounded-xl shadow-2xl grid grid-cols-3 gap-6 text-[10px] tracking-wider font-light normal-case text-neutral-400">
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Ethnic Wear</p>
                      <Link href="/shop?category=Ethnic+Wear&gender=Women" className="block hover:text-gold py-0.5">Silk Sarees</Link>
                      <Link href="/shop?category=Ethnic+Wear&gender=Women" className="block hover:text-gold py-0.5">Raw Silk Lehengas</Link>
                      <Link href="/shop?category=Ethnic+Wear&gender=Women" className="block hover:text-gold py-0.5">Anarkali Suits</Link>
                    </div>
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Western Wear</p>
                      <Link href="/shop?category=Women's+Fashion" className="block hover:text-gold py-0.5">Mulberry Silk Slip Gowns</Link>
                      <Link href="/shop?category=Women's+Fashion" className="block hover:text-gold py-0.5">Crepe Midi Dresses</Link>
                      <Link href="/shop?category=Women's+Fashion" className="block hover:text-gold py-0.5">Premium Coordinate Sets</Link>
                    </div>
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Footwear</p>
                      <Link href="/shop?category=Footwear&gender=Women" className="block hover:text-gold py-0.5">Crystal Stiletto Pumps</Link>
                      <Link href="/shop?category=Footwear&gender=Women" className="block hover:text-gold py-0.5">Embellished Mules</Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Men's Category with Mega Menu */}
              <div 
                className="relative h-full flex items-center cursor-pointer py-4"
                onMouseEnter={() => setActiveMegaMenu("men")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`hover:text-gold transition-colors flex items-center gap-0.5 ${activeMegaMenu === "men" ? "text-gold" : "text-neutral-300"}`}>
                  <span>Men</span>
                  <ChevronDown size={11} />
                </button>

                {activeMegaMenu === "men" && (
                  <div className="absolute top-20 left-0 w-[550px] bg-black border border-neutral-900 p-6 rounded-xl shadow-2xl grid grid-cols-3 gap-6 text-[10px] tracking-wider font-light normal-case text-neutral-400">
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Ethnic Wear</p>
                      <Link href="/shop?category=Ethnic+Wear&gender=Men" className="block hover:text-gold py-0.5">Banarasi Silk Sherwanis</Link>
                      <Link href="/shop?category=Ethnic+Wear&gender=Men" className="block hover:text-gold py-0.5">Raw Silk Kurta Sets</Link>
                      <Link href="/shop?category=Ethnic+Wear&gender=Men" className="block hover:text-gold py-0.5">Bespoke Nehru Jackets</Link>
                    </div>
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Formal Wear</p>
                      <Link href="/shop?category=Men's+Fashion" className="block hover:text-gold py-0.5">Italian Cotton Oxford Shirts</Link>
                      <Link href="/shop?category=Men's+Fashion" className="block hover:text-gold py-0.5">Super 120s Wool Blazers</Link>
                      <Link href="/shop?category=Men's+Fashion" className="block hover:text-gold py-0.5">Tailored Trousers</Link>
                    </div>
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Footwear</p>
                      <Link href="/shop?category=Footwear&gender=Men" className="block hover:text-gold py-0.5">Calfskin Penny Loafers</Link>
                      <Link href="/shop?category=Footwear&gender=Men" className="block hover:text-gold py-0.5">Bespoke Leather Oxfords</Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Accessories Category with Mega Menu */}
              <div 
                className="relative h-full flex items-center cursor-pointer py-4"
                onMouseEnter={() => setActiveMegaMenu("accessories")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`hover:text-gold transition-colors flex items-center gap-0.5 ${activeMegaMenu === "accessories" ? "text-gold" : "text-neutral-300"}`}>
                  <span>Accessories</span>
                  <ChevronDown size={11} />
                </button>

                {activeMegaMenu === "accessories" && (
                  <div className="absolute top-20 left-0 w-[400px] bg-black border border-neutral-900 p-6 rounded-xl shadow-2xl grid grid-cols-2 gap-6 text-[10px] tracking-wider font-light normal-case text-neutral-400">
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Lifestyle</p>
                      <Link href="/shop?category=Accessories" className="block hover:text-gold py-0.5">Gold Watch Collections</Link>
                      <Link href="/shop?category=Accessories" className="block hover:text-gold py-0.5">Full-grain Leather Belts</Link>
                    </div>
                    <div className="space-y-3">
                      <p className="text-white font-semibold uppercase text-[10px] tracking-widest border-b border-neutral-900 pb-1.5">Occasion Wear</p>
                      <Link href="/shop?category=Accessories" className="block hover:text-gold py-0.5">Pearl Necklaces</Link>
                      <Link href="/shop?category=Accessories" className="block hover:text-gold py-0.5">Designer Cufflinks</Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/stores"
                className={`hover:text-gold transition-colors py-2 ${
                  pathname === "/stores" ? "text-gold font-medium" : "text-neutral-300"
                }`}
              >
                Boutiques
              </Link>
              
              <Link
                href="/about"
                className={`hover:text-gold transition-colors py-2 ${
                  pathname === "/about" ? "text-gold font-medium" : "text-neutral-300"
                }`}
              >
                Our Story
              </Link>
            </nav>

            {/* Quick Panel Dashboard switchers & Action Icons */}
            <div className="hidden md:flex items-center space-x-5 text-neutral-350 select-none">
              
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hover:text-gold transition-colors p-1"
                aria-label="Toggle search"
              >
                <Search size={17} strokeWidth={1.5} />
              </button>

              {/* Wishlist */}
              <Link href="/wishlist" className="hover:text-gold transition-colors p-1 relative" aria-label="Wishlist">
                <Heart size={17} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-black font-semibold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link href="/cart" className="hover:text-gold transition-colors p-1 relative" aria-label="Cart">
                <ShoppingBag size={17} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-black font-bold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Panels Switcher Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onBlur={() => setTimeout(() => setProfileDropdownOpen(false), 250)}
                  className="hover:text-gold transition-colors p-1 flex items-center gap-0.5"
                >
                  <User size={17} strokeWidth={1.5} />
                  <ChevronDown size={10} />
                </button>

                <AnimatePresence>
                  {profileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-3 w-48 bg-black border border-neutral-900 rounded-xl overflow-hidden shadow-2xl z-50 text-[10px] uppercase tracking-wider font-light"
                    >
                      <Link href="/dashboard" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-950 hover:text-gold text-neutral-300 border-b border-neutral-900/50">
                        <UserCheck size={12} className="text-gold" />
                        <span>User Dashboard</span>
                      </Link>
                      <Link href="/store-dashboard" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-950 hover:text-gold text-neutral-300 border-b border-neutral-900/50">
                        <Store size={12} className="text-gold" />
                        <span>Boutique Owner</span>
                      </Link>
                      {currentUser?.role === "Admin" && (
                        <Link href="/admin" className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-950 hover:text-gold text-gold border-b border-neutral-900/50">
                          <Shield size={12} />
                          <span>Admin Control</span>
                        </Link>
                      )}
                      <div className="px-4 py-2 bg-neutral-950 text-[8px] text-neutral-600 tracking-normal normal-case">
                        Role: {currentUser?.role}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Express same day delivery indicator */}
              <div className="flex items-center gap-1.5 text-[9px] text-neutral-400 border border-neutral-850 bg-neutral-900/40 px-2.5 py-1.5 rounded-full">
                <Clock size={11} className="text-gold" />
                <span>3-Hr Delivery</span>
              </div>
            </div>

            {/* Mobile Menu Actions */}
            <div className="md:hidden flex items-center space-x-3.5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-neutral-300 hover:text-gold p-1"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>

              <Link href="/cart" className="text-neutral-300 hover:text-gold p-1 relative">
                <ShoppingBag size={18} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-black font-bold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-neutral-300 hover:text-gold p-1"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Global Search Overlay Dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-20 left-0 w-full bg-black/95 border-b border-neutral-800 py-6 px-4 md:px-8 z-30"
            >
              <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center border border-neutral-700 bg-neutral-900 rounded-full overflow-hidden px-4">
                <Search size={18} className="text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search sarees, loafers, boutiques, or designs in Hyderabad..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:ring-0 py-3.5 px-3"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold-hover text-black text-xs font-semibold px-5 py-2.5 rounded-full my-1 transition-colors uppercase tracking-wider"
                >
                  Search
                </button>
              </form>
              <div className="max-w-3xl mx-auto flex flex-wrap gap-3 mt-4 text-[10px] uppercase tracking-wider text-neutral-500 justify-center">
                <span>Trending Searches:</span>
                <button onClick={() => handleQuickSearch("Lehenga")} className="hover:text-gold">Lehenga</button>
                <button onClick={() => handleQuickSearch("Silk")} className="hover:text-gold">Pure Silk</button>
                <button onClick={() => handleQuickSearch("Penny Loafers")} className="hover:text-gold">Loafers</button>
                <button onClick={() => handleQuickSearch("Zari")} className="hover:text-gold">Zari Couture</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-neutral-900 bg-black/98 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-4 text-xs font-light uppercase tracking-widest text-neutral-300">
                <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="block py-2 border-b border-neutral-900 hover:text-gold">
                  New Arrivals
                </Link>
                <Link href="/shop?category=Women's+Fashion" onClick={() => setMobileMenuOpen(false)} className="block py-2 border-b border-neutral-900 hover:text-gold">
                  Women's Wear
                </Link>
                <Link href="/shop?category=Men's+Fashion" onClick={() => setMobileMenuOpen(false)} className="block py-2 border-b border-neutral-900 hover:text-gold">
                  Men's Wear
                </Link>
                <Link href="/shop?category=Ethnic+Wear" onClick={() => setMobileMenuOpen(false)} className="block py-2 border-b border-neutral-900 hover:text-gold">
                  Ethnic Wear
                </Link>
                <Link href="/stores" onClick={() => setMobileMenuOpen(false)} className="block py-2 border-b border-neutral-900 hover:text-gold">
                  Boutiques
                </Link>
                
                <div className="pt-4 border-t border-neutral-900 grid grid-cols-2 gap-3 text-center text-[10px] font-bold">
                  <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="bg-neutral-900 hover:bg-neutral-800 text-white py-2.5 rounded-lg border border-neutral-800 flex items-center justify-center gap-1">
                    <User size={12} className="text-gold" />
                    <span>Customer</span>
                  </Link>
                  <Link href="/store-dashboard" onClick={() => setMobileMenuOpen(false)} className="bg-neutral-900 hover:bg-neutral-800 text-white py-2.5 rounded-lg border border-neutral-800 flex items-center justify-center gap-1">
                    <Store size={12} className="text-gold" />
                    <span>Shop Owner</span>
                  </Link>
                  {currentUser?.role === "Admin" && (
                    <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="col-span-2 bg-neutral-950 border border-gold/30 hover:border-white text-gold py-2.5 rounded-lg flex items-center justify-center gap-1">
                      <Shield size={12} />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
