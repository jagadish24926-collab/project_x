"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { useApp } from "@/context/AppContext";
import { MapPin, Phone, CreditCard, DollarSign, FileText, Check, Clock, Loader2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const couponQuery = searchParams.get("coupon");

  const { cart, currentUser, placeOrder } = useApp();

  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "Online">("COD");
  const [orderNotes, setOrderNotes] = useState("");
  const [couponCode, setCouponCode] = useState(couponQuery || "");

  // Payment popup state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentStep, setPaymentStep] = useState<"processing" | "success">("processing");
  const [placedOrderId, setPlacedOrderId] = useState("");

  // Populate default address
  useEffect(() => {
    if (currentUser && currentUser.addresses.length > 0) {
      setSelectedAddressId(currentUser.addresses[0].id);
    }
  }, [currentUser]);

  // Cart total calculations
  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.flashSale && item.product.flashSalePrice
      ? item.product.flashSalePrice
      : item.product.price * (1 - item.product.discountPercentage / 100);
    return acc + price * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 150 : 0;
  let discount = 0;

  if (couponCode === "WELCOMEGOLD") {
    discount = Math.min(subtotal * 0.1, 1500);
  } else if (couponCode === "SAME-DAY") {
    discount = 150;
  }

  const total = subtotal + deliveryFee - discount;

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) return;

    if (paymentMethod === "Online") {
      // Simulate Razorpay transaction
      setPaymentModalOpen(true);
      setPaymentStep("processing");

      setTimeout(async () => {
        const order = await placeOrder(selectedAddressId, paymentMethod, couponCode || undefined, orderNotes);
        if (order) {
          setPlacedOrderId(order.id);
          setPaymentStep("success");
          
          // Trigger confetti explosion
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
          });
          
          // Wait 2 seconds then redirect
          setTimeout(() => {
            setPaymentModalOpen(false);
            router.push(`/tracking?id=${order.id}`);
          }, 2000);
        }
      }, 2500);
    } else {
      // Cash on Delivery - Place immediately
      const order = await placeOrder(selectedAddressId, paymentMethod, couponCode || undefined, orderNotes);
      if (order) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        triggerSuccessRedirect(order.id);
      }
    }
  };

  const triggerSuccessRedirect = (orderId: string) => {
    setPlacedOrderId(orderId);
    setPaymentModalOpen(true);
    setPaymentStep("success");
    setTimeout(() => {
      setPaymentModalOpen(false);
      router.push(`/tracking?id=${orderId}`);
    }, 2000);
  };

  if (cart.length === 0 && !placedOrderId) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-gold" size={24} />
        <p className="text-neutral-500 text-xs">Redirecting to cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        <h1 className="font-serif text-3xl font-light tracking-wide text-white mb-10 border-b border-neutral-900 pb-4">
          Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Checkout Form - Left Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Shipping Address Selector */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-white flex items-center gap-2">
                <MapPin size={14} className="text-gold" />
                1. Delivery Address (Hyderabad Only)
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {currentUser?.addresses.map((addr) => (
                  <button
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`text-left p-4 rounded-xl border text-xs flex flex-col justify-between h-32 transition-all ${
                      selectedAddressId === addr.id
                        ? "border-gold bg-gold/5"
                        : "border-neutral-900 bg-neutral-950 hover:border-neutral-800"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white uppercase tracking-wider text-[10px]">{addr.tag}</span>
                        {selectedAddressId === addr.id && <span className="bg-gold text-black text-[8px] font-extrabold px-1.5 py-0.5 rounded">Active</span>}
                      </div>
                      <p className="text-neutral-400 font-light leading-relaxed line-clamp-2 mt-2">
                        {addr.line}, {addr.area}
                      </p>
                    </div>
                    <span className="text-neutral-500 text-[10px]">Postal Code: {addr.postalCode}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-white flex items-center gap-2">
                <CreditCard size={14} className="text-gold" />
                2. Select Payment Mode
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Cash on Delivery */}
                <button
                  onClick={() => setPaymentMethod("COD")}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === "COD"
                      ? "border-gold bg-gold/5 text-white"
                      : "border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800"
                  }`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-neutral-900 ${paymentMethod === "COD" ? "text-gold" : "text-neutral-600"}`}>
                    <DollarSign size={16} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Cash on Delivery (COD)</p>
                    <p className="text-[10px] text-neutral-500 font-light mt-0.5">Pay in cash or UPI at delivery check.</p>
                  </div>
                </button>

                {/* Online Payment */}
                <button
                  onClick={() => setPaymentMethod("Online")}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === "Online"
                      ? "border-gold bg-gold/5 text-white"
                      : "border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800"
                  }`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-neutral-900 ${paymentMethod === "Online" ? "text-gold" : "text-neutral-600"}`}>
                    <CreditCard size={16} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Online Credit/Debit Card/UPI</p>
                    <p className="text-[10px] text-neutral-500 font-light mt-0.5">Powered by simulated Razorpay gateway.</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Order Notes */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-white flex items-center gap-2">
                <FileText size={14} className="text-gold" />
                3. Order Notes & Custom Instructions (Optional)
              </h2>
              <textarea
                rows={3}
                placeholder="e.g. Leave package with security guard, call before delivery, require tailored alterations details..."
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                className="w-full bg-black border border-neutral-850 rounded-xl text-xs py-3 px-4 focus:outline-none focus:border-gold resize-none"
              ></textarea>
            </div>

          </div>

          {/* Pricing Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-6">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                Order Review
              </h3>

              {/* Items recap list */}
              <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const itemPrice = item.product.flashSale && item.product.flashSalePrice
                    ? item.product.flashSalePrice
                    : item.product.price * (1 - item.product.discountPercentage / 100);
                  return (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex justify-between items-center text-xs font-light">
                      <div className="truncate pr-4">
                        <span className="text-neutral-300 font-normal">{item.product.name}</span>
                        <span className="text-[10px] text-neutral-500 block">
                          Size: {item.selectedSize} | Qty: {item.quantity}
                        </span>
                      </div>
                      <span className="text-neutral-400">₹{(itemPrice * item.quantity).toLocaleString("en-IN")}</span>
                    </div>
                  );
                })}
              </div>

              {/* Calculations */}
              <div className="border-t border-neutral-900 pt-4 space-y-3.5 text-xs font-light text-neutral-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Same-Day Delivery</span>
                  <span className="text-white">₹{deliveryFee.toLocaleString("en-IN")}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Discount Coupon ({couponCode})</span>
                    <span>-₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="border-t border-neutral-900 pt-4 flex justify-between text-sm text-white font-semibold">
                  <span>Grand Total</span>
                  <span className="text-gold text-base">₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Place Order Action */}
              <button
                onClick={handlePlaceOrder}
                disabled={!selectedAddressId}
                className="w-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Place Order (₹{total.toLocaleString("en-IN")})</span>
              </button>

              <div className="flex items-center gap-1.5 justify-center text-[9px] text-neutral-600 font-light">
                <Clock size={11} className="text-gold" />
                <span>Hyderabadi courier concierge same-day dispatch active.</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* simulated Razorpay Payment modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-neutral-900 w-full max-w-sm rounded-3xl p-8 text-center space-y-6 gold-glow animate-fade-in">
            {paymentStep === "processing" ? (
              <>
                <Loader2 className="animate-spin text-gold mx-auto" size={36} />
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-light text-white tracking-wide">Razorpay Gateway</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Simulating secure card transaction authorize. <br />
                    Please do not close this window...
                  </p>
                </div>
                <div className="flex justify-center items-center gap-2 border border-neutral-900 bg-black py-2.5 rounded-xl text-[10px] text-neutral-500 font-light">
                  <CreditCard size={12} className="text-gold" />
                  <span>Secure 256-bit SSL connection</span>
                </div>
              </>
            ) : (
              <>
                <div className="w-12 h-12 bg-gold/15 text-gold border border-gold/40 rounded-full flex items-center justify-center mx-auto">
                  <Check size={20} className="stroke-[2.5px]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-light text-white tracking-wide">Transaction Successful!</h3>
                  <p className="text-xs text-neutral-400">
                    Boutique order: <strong className="text-white font-mono">{placedOrderId}</strong> has been confirmed.
                  </p>
                  <p className="text-[10px] text-neutral-500 font-light">
                    Rider dispatch in progress. Redirecting you to order tracking...
                  </p>
                </div>
                <Sparkles className="text-gold/40 mx-auto animate-pulse" size={20} />
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
      <MobileNav />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="font-serif text-2xl tracking-[0.2em] animate-pulse">SECURE CHECKOUT...</div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
