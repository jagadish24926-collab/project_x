"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getOrders, saveOrder } from "@/lib/db";
import { Order, OrderStatus } from "@/lib/types";
import { Clock, MapPin, Check, Phone, ShieldCheck, Box, UserCheck, ArrowLeft, RefreshCw, Smartphone } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

function TrackingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("id");
  const { refreshOrders } = useApp();

  const [order, setOrder] = useState<Order | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps: { label: OrderStatus; desc: string }[] = [
    { label: "Order Placed", desc: "Awaiting store confirmation" },
    { label: "Store Accepted", desc: "Boutique approved order" },
    { label: "Preparing", desc: "Garments being detailed/alterated" },
    { label: "Packed", desc: "Holographically sealed packaging" },
    { label: "Rider Assigned", desc: "Concierge courier assigned" },
    { label: "Picked Up", desc: "Concierge rider picked up package" },
    { label: "Out For Delivery", desc: "Rider navigating to address" },
    { label: "Delivered", desc: "Hand-delivered with OTP checked" }
  ];

  const fetchOrder = async () => {
    if (!orderId) return;
    const allOrders = await getOrders();
    const found = allOrders.find((o) => o.id === orderId);
    if (found) {
      setOrder(found);
      const stepIdx = steps.findIndex((s) => s.label === found.status);
      setActiveStep(stepIdx > -1 ? stepIdx : 0);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  // Simulator helper to transition status for testing same-day delivery
  const handleSimulateStep = async (nextStatus: OrderStatus) => {
    if (!order) return;
    const updatedOrder = { ...order, status: nextStatus };
    if (nextStatus === "Delivered") {
      updatedOrder.paymentStatus = "Paid";
    }
    
    // Save to DB
    const { saveOrder: dbSaveOrder } = await import("@/lib/db");
    await dbSaveOrder(updatedOrder);
    setOrder(updatedOrder);
    
    // Update local steps
    const stepIdx = steps.findIndex((s) => s.label === nextStatus);
    setActiveStep(stepIdx > -1 ? stepIdx : 0);
    
    // Refresh global context orders
    await refreshOrders();
  };

  if (!orderId) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
        <p className="text-red-500 text-xs uppercase tracking-wider font-semibold">Missing Order ID</p>
        <Link href="/" className="text-xs text-gold underline">Return to Homepage</Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="animate-spin text-gold" size={24} />
        <p className="text-neutral-500 text-xs">Locating boutique order...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1 space-y-10">
        
        {/* Header toolbar */}
        <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
          <div className="space-y-1">
            <Link href="/" className="text-[10px] text-neutral-500 hover:text-white uppercase tracking-widest flex items-center gap-1">
              <ArrowLeft size={10} />
              <span>Back to home</span>
            </Link>
            <h1 className="font-serif text-2xl font-light text-white">
              Track Order: <span className="font-mono text-gold font-bold">{order.id}</span>
            </h1>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Same-Day Concierge Dispatch</span>
          </div>
        </div>

        {/* Simulator Panel for testing */}
        <div className="bg-neutral-950 border border-gold/20 bg-gradient-to-r from-gold/5 via-transparent to-transparent rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-gold flex items-center gap-1.5">
              <Smartphone size={14} />
              Hyperlocal Delivery Concierge Simulator
            </h2>
            <span className="text-[9px] text-neutral-500 uppercase">Test Controls Only</span>
          </div>
          <p className="text-[11px] text-neutral-400 font-light leading-relaxed">
            As a partner boutique owner or concierge rider, simulate order progression state-by-state. Clicking updates customer notification channels and dashboards.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {steps.map((st, i) => (
              <button
                key={st.label}
                disabled={order.status === "Delivered" && st.label !== "Order Placed"}
                onClick={() => handleSimulateStep(st.label)}
                className={`px-3 py-1.5 rounded border text-[9px] tracking-wider uppercase font-semibold transition-all ${
                  order.status === st.label
                    ? "border-gold bg-gold text-black scale-102"
                    : "border-neutral-850 hover:border-neutral-700 text-neutral-400 bg-neutral-950"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main tracking status visual */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Timeline - Left Column */}
          <div className="lg:col-span-2 bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-8">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
              Delivery Progress
            </h2>

            {/* Visual Timeline dots */}
            <div className="relative pl-6 space-y-8 before:absolute before:top-2 before:left-2 before:bottom-2 before:w-[1.5px] before:bg-neutral-800">
              {steps.map((st, idx) => {
                const isCompleted = idx <= activeStep;
                const isActive = idx === activeStep;

                return (
                  <div key={st.label} className="relative flex items-start gap-4">
                    {/* Circle Indicator */}
                    <span
                      className={`absolute -left-6 top-1 w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-all ${
                        isCompleted
                          ? "border-gold bg-gold text-black"
                          : "border-neutral-850 bg-black text-neutral-600"
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={10} className="stroke-[3px]" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-700"></span>
                      )}
                    </span>

                    {/* Description Text */}
                    <div className="space-y-0.5">
                      <p
                        className={`text-xs uppercase tracking-wider font-semibold ${
                          isActive ? "text-gold font-bold" : isCompleted ? "text-white" : "text-neutral-500"
                        }`}
                      >
                        {st.label}
                      </p>
                      <p className="text-[10px] text-neutral-500 font-light leading-relaxed">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Courier & Order Metadata - Right Column */}
          <div className="space-y-6">
            
            {/* Courier Rider Card */}
            {activeStep >= 4 && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-4 gold-glow">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-white">
                  Your Concierge Rider
                </h3>
                <div className="flex items-center gap-3.5 pt-1">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Rider Ramesh"
                    className="w-11 h-11 rounded-full object-cover border border-neutral-800"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">Ramesh Kumar</p>
                    <p className="text-[10px] text-neutral-500 font-light mt-0.5">Honda Activa • TS-09-EF-4321</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-light bg-black py-2.5 px-3 rounded-xl border border-neutral-900">
                  <Smartphone size={12} className="text-gold" />
                  <span>Call rider: +91 99887 76655</span>
                </div>
              </div>
            )}

            {/* Delivery OTP verification */}
            {order.status !== "Delivered" && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 text-center space-y-3">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Delivery Verification OTP</span>
                <p className="font-mono text-3xl font-bold tracking-[0.25em] text-white pt-1">
                  {order.deliveryOtp || "4892"}
                </p>
                <p className="text-[9px] text-neutral-600 font-light leading-relaxed">
                  Provide this passcode to your concierge courier upon physical delivery confirmation.
                </p>
              </div>
            )}

            {/* Summary Details */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 space-y-4 text-xs font-light text-neutral-400 leading-relaxed">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                Summary
              </h3>
              
              <div className="space-y-2.5">
                <p><span className="text-neutral-500">Boutique:</span> <strong className="text-white font-medium">{order.storeName}</strong></p>
                <p className="flex items-start gap-1">
                  <MapPin size={12} className="text-gold mt-0.5 flex-shrink-0" />
                  <span>{order.shippingAddress}</span>
                </p>
                <p><span className="text-neutral-500">Method:</span> <strong className="text-white font-medium">{order.paymentMethod} ({order.paymentStatus})</strong></p>
                <p className="border-t border-neutral-900 pt-3 flex justify-between text-white font-semibold">
                  <span>Grand Total</span>
                  <span className="text-gold">₹{order.total.toLocaleString("en-IN")}</span>
                </p>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="font-serif text-2xl tracking-[0.2em] animate-pulse">TRACKING STATUS...</div>
      </div>
    }>
      <TrackingContent />
    </Suspense>
  );
}
