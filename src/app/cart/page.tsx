"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { useApp } from "@/context/AppContext";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, Percent, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { cart, updateCartQuantity, removeFromCart } = useApp();

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Totals calculations
  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.flashSale && item.product.flashSalePrice
      ? item.product.flashSalePrice
      : item.product.price * (1 - item.product.discountPercentage / 100);
    return acc + price * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 150 : 0; // ₹150 same-day flat fee inside Hyderabad
  let discount = 0;

  if (appliedCoupon === "WELCOMEGOLD") {
    discount = Math.min(subtotal * 0.1, 1500); // 10% off up to ₹1500
  } else if (appliedCoupon === "SAME-DAY") {
    discount = 150; // free delivery
  }

  const total = subtotal + deliveryFee - discount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "WELCOMEGOLD" || code === "SAME-DAY") {
      setAppliedCoupon(code);
      setCouponError(null);
    } else {
      setCouponError("Invalid coupon code. Try WELCOMEGOLD or SAME-DAY.");
      setAppliedCoupon(null);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const handleCheckoutRedirect = () => {
    // Save applied coupon to query or state if needed, or checkout will read it directly from global contexts
    const query = appliedCoupon ? `?coupon=${appliedCoupon}` : "";
    router.push(`/checkout${query}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 flex flex-col">
        <h1 className="font-serif text-3xl font-light tracking-wide text-white mb-10 border-b border-neutral-900 pb-4">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-24 border border-neutral-900 bg-neutral-950 rounded-3xl space-y-6 max-w-xl mx-auto w-full my-auto">
            <ShoppingBag size={42} className="text-gold/40 mx-auto" />
            <div className="space-y-2">
              <h2 className="font-serif text-xl font-light text-neutral-300">Your bag is empty</h2>
              <p className="text-xs text-neutral-600 max-w-xs mx-auto leading-relaxed">
                Items added to your shopping bag will be prepared for immediate same-day delivery inside Hyderabad.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-block bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors"
            >
              Browse Boutiques
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Cart Items list */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, idx) => {
                const itemPrice = item.product.flashSale && item.product.flashSalePrice
                  ? item.product.flashSalePrice
                  : item.product.price * (1 - item.product.discountPercentage / 100);
                const itemTotal = itemPrice * item.quantity;
                return (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`}
                    className="flex bg-neutral-950 border border-neutral-900 rounded-2xl p-4 sm:p-6 gap-4 sm:gap-6 relative group hover:border-neutral-800 transition-colors"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 sm:w-24 aspect-[3/4] rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Specifications */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="space-y-1 sm:space-y-1.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{item.product.storeName}</span>
                            <h3 className="text-xs sm:text-sm font-medium text-white truncate max-w-[200px] sm:max-w-[300px]">
                              <Link href={`/shop/${item.product.id}`} className="hover:text-gold transition-colors">
                                {item.product.name}
                              </Link>
                            </h3>
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-white">₹{itemTotal.toLocaleString("en-IN")}</span>
                        </div>

                        {/* Size & Color Info */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-neutral-400 font-light pt-0.5">
                          <span>Size: <strong className="text-white font-medium">{item.selectedSize}</strong></span>
                          <span className="flex items-center gap-1">
                            Color:
                            <span className="w-2.5 h-2.5 rounded-full border border-neutral-800" style={{ backgroundColor: item.selectedColor.hex }}></span>
                            <strong className="text-white font-medium">{item.selectedColor.name}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Quantity Toggles & Trash */}
                      <div className="flex justify-between items-center pt-4">
                        <div className="flex items-center border border-neutral-900 rounded bg-black">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                            className="p-1 sm:p-1.5 text-neutral-400 hover:text-white"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                            className="p-1 sm:p-1.5 text-neutral-400 hover:text-white"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                          className="text-neutral-500 hover:text-red-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Checkout Pricing Card */}
            <div className="space-y-6">
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-6">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                  Summary
                </h3>

                {/* Subtotal list */}
                <div className="space-y-3.5 text-xs font-light text-neutral-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Express Same-Day Delivery</span>
                    <span className="text-white">₹{deliveryFee.toLocaleString("en-IN")}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-gold">
                      <span className="flex items-center gap-1">
                        <Percent size={11} />
                        <span>Promo Code: {appliedCoupon}</span>
                      </span>
                      <span>-₹{discount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="border-t border-neutral-900 pt-4 flex justify-between text-sm text-white font-semibold">
                    <span>Total</span>
                    <span className="text-gold text-base">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Checkout button */}
                <button
                  onClick={handleCheckoutRedirect}
                  className="w-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Checkout</span>
                  <ArrowRight size={12} />
                </button>
              </div>

              {/* Coupon inputs */}
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-4">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1">
                  <Percent size={12} className="text-gold" />
                  <span>Promo Coupon Code</span>
                </span>
                
                {appliedCoupon ? (
                  <div className="bg-gold/5 border border-gold/20 rounded-xl p-3.5 flex justify-between items-center text-xs">
                    <div className="space-y-0.5">
                      <p className="text-gold font-bold">{appliedCoupon} Applied</p>
                      <p className="text-[9px] text-neutral-500">
                        {appliedCoupon === "WELCOMEGOLD" ? "10% off lehenga & suit luxury collections" : "Free hyperlocal express shipping"}
                      </p>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-neutral-500 hover:text-white uppercase text-[9px] font-bold tracking-wider"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. WELCOMEGOLD"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-black border border-neutral-850 rounded-lg text-xs py-2 px-3 focus:outline-none focus:border-gold"
                    />
                    <button
                      type="submit"
                      className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-[10px] uppercase font-bold tracking-wider px-4 rounded-lg transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponError && <p className="text-[10px] text-red-500 font-light">{couponError}</p>}
                
                <div className="text-[9px] text-neutral-600 font-light space-y-1 leading-relaxed">
                  <p>• Apply <strong className="text-neutral-500 font-medium">WELCOMEGOLD</strong> to claim 10% discount on order subtotals.</p>
                  <p>• Apply <strong className="text-neutral-500 font-medium">SAME-DAY</strong> to request free delivery concierge.</p>
                </div>
              </div>

              {/* Secure note */}
              <div className="flex items-center gap-2 text-[10px] text-neutral-600 font-light px-2 justify-center">
                <ShieldCheck size={14} className="text-emerald-700" />
                <span>Hyperlocal deliveries are OTP-verified at drop-off.</span>
              </div>
            </div>
            
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
