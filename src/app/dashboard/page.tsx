"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { useApp } from "@/context/AppContext";
import { User, ShoppingBag, MapPin, Heart, Shield, Plus, Trash2, Check, Smartphone, Key, Mail, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CustomerDashboard() {
  const router = useRouter();
  const { currentUser, orders, wishlist, toggleWishlist, addToCart, switchUserRole } = useApp();

  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "addresses" | "wishlist">("profile");

  // Profile Form States
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");

  // Address Form States
  const [addressTag, setAddressTag] = useState("Home");
  const [addressArea, setAddressArea] = useState("Jubilee Hills");
  const [addressLine, setAddressLine] = useState("");
  const [addressZip, setAddressZip] = useState("");
  
  // UX Feedback
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [addressSuccess, setAddressSuccess] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileEmail(currentUser.email);
      setProfilePhone(currentUser.phone);
    }
  }, [currentUser]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      name: profileName,
      email: profileEmail,
      phone: profilePhone
    };

    const { saveCurrentUser } = await import("@/lib/db");
    await saveCurrentUser(updatedUser);
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !addressLine || !addressZip) return;

    const newAddr = {
      id: `addr-${Date.now()}`,
      tag: addressTag,
      area: addressArea,
      line: addressLine,
      postalCode: addressZip
    };

    const updatedUser = {
      ...currentUser,
      addresses: [...currentUser.addresses, newAddr]
    };

    const { saveCurrentUser } = await import("@/lib/db");
    await saveCurrentUser(updatedUser);
    
    // Reset form
    setAddressLine("");
    setAddressZip("");
    setAddressSuccess(true);
    setTimeout(() => setAddressSuccess(false), 3000);
  };

  const handleDeleteAddress = async (addrId: string) => {
    if (!currentUser) return;
    if (currentUser.addresses.length <= 1) {
      alert("You must keep at least one delivery address for hyperlocal dispatches.");
      return;
    }

    const updatedUser = {
      ...currentUser,
      addresses: currentUser.addresses.filter((a) => a.id !== addrId)
    };

    const { saveCurrentUser } = await import("@/lib/db");
    await saveCurrentUser(updatedUser);
  };

  const handleAddToCart = (product: any) => {
    const sz = product.sizes.length > 0 ? product.sizes[0] : "Free";
    const cl = product.colors.length > 0 ? product.colors[0] : { name: "Default", hex: "#000000" };
    addToCart(product, sz, cl, 1);
  };

  // Filter orders related to this customer
  const customerOrders = orders.filter((o) => o.customerId === currentUser?.id);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-10">
        
        {/* Profile Card Header */}
        <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-16 h-16 rounded-full bg-gold/15 text-gold border border-gold/30 flex items-center justify-center text-xl font-bold uppercase">
              {currentUser?.name ? currentUser.name.charAt(0) : "U"}
            </div>
            <div className="space-y-1">
              <h1 className="font-serif text-2xl font-light text-white">{currentUser?.name}</h1>
              <p className="text-xs text-neutral-500 font-light">{currentUser?.email} • {currentUser?.phone}</p>
            </div>
          </div>

          <div className="text-[10px] text-neutral-500 font-light flex items-center gap-1.5 uppercase tracking-wider bg-neutral-900/60 border border-neutral-850 px-4 py-1.5 rounded-full">
            <Smartphone size={12} className="text-gold" />
            <span>Hyperlocal Member</span>
          </div>
        </div>

        {/* Dashboard grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Side Tabs */}
          <aside className="space-y-1 md:space-y-2 lg:col-span-1 border-r border-neutral-900 pr-6">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left py-3 px-4 rounded-xl text-xs font-medium uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                activeTab === "profile" ? "bg-neutral-900 text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <User size={14} />
              <span>Personal Details</span>
            </button>

            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full text-left py-3 px-4 rounded-xl text-xs font-medium uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                activeTab === "orders" ? "bg-neutral-900 text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <ShoppingBag size={14} />
              <span>My Orders ({customerOrders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("addresses")}
              className={`w-full text-left py-3 px-4 rounded-xl text-xs font-medium uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                activeTab === "addresses" ? "bg-neutral-900 text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <MapPin size={14} />
              <span>Saved Addresses</span>
            </button>

            <button
              onClick={() => setActiveTab("wishlist")}
              className={`w-full text-left py-3 px-4 rounded-xl text-xs font-medium uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                activeTab === "wishlist" ? "bg-neutral-900 text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Heart size={14} />
              <span>Favorites ({wishlist.length})</span>
            </button>
          </aside>

          {/* Tab Content Display */}
          <section className="lg:col-span-3 space-y-6">
            
            {/* T1: PROFILE SETTINGS */}
            {activeTab === "profile" && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                  Account details
                </h2>

                <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Full Name</label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Phone Number</label>
                      <input
                        type="text"
                        required
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Email Address</label>
                    <input
                      type="email"
                      required
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full flex items-center gap-1.5 transition-colors pt-2.5"
                  >
                    {profileSuccess ? (
                      <>
                        <Check size={12} className="text-emerald-600 stroke-[3px]" />
                        <span>Updated successfully</span>
                      </>
                    ) : (
                      <span>Save profile details</span>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* T2: ORDERS TRACKER */}
            {activeTab === "orders" && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                  Boutique Orders History
                </h2>

                {customerOrders.length === 0 ? (
                  <div className="text-center py-10 space-y-2">
                    <ShoppingBag size={24} className="text-neutral-700 mx-auto" />
                    <p className="text-xs text-neutral-500 italic">You haven't placed any boutique orders yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {customerOrders.slice().reverse().map((o) => (
                      <div
                        key={o.id}
                        className="border border-neutral-900 bg-black p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-neutral-850 transition-colors"
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-white font-mono">{o.id}</p>
                          <p className="text-[10px] text-gold uppercase tracking-wider">{o.storeName}</p>
                          <p className="text-[10px] text-neutral-500 font-light">{new Date(o.createdAt).toLocaleDateString()} • {o.items.length} item(s)</p>
                        </div>
                        
                        <div className="flex sm:flex-col items-start sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 border-neutral-900 pt-3 sm:pt-0">
                          <p className="text-xs font-semibold text-white">₹{o.total.toLocaleString("en-IN")}</p>
                          <span className="bg-neutral-900 text-gold text-[8px] font-extrabold px-2 py-0.5 rounded-full mt-1.5 uppercase border border-gold/20">{o.status}</span>
                        </div>

                        <button
                          onClick={() => router.push(`/tracking?id=${o.id}`)}
                          className="w-full sm:w-auto border border-neutral-800 hover:border-white text-white text-[9px] uppercase font-bold tracking-wider px-4 py-2.5 rounded-lg flex items-center justify-center gap-0.5 transition-colors mt-2 sm:mt-0"
                        >
                          <span>Track Delivery</span>
                          <ChevronRight size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* T3: ADDRESSES MANAGER */}
            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-4">
                  <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                    Add New Hyderabad Address
                  </h2>

                  <form onSubmit={handleAddAddress} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Address Tag</label>
                        <select
                          value={addressTag}
                          onChange={(e) => setAddressTag(e.target.value)}
                          className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                        >
                          <option value="Home">Home</option>
                          <option value="Office">Office</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      
                      <div className="space-y-1.5 col-span-1">
                        <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Hyderabad Area *</label>
                        <select
                          value={addressArea}
                          onChange={(e) => setAddressArea(e.target.value)}
                          className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                        >
                          <option value="Jubilee Hills">Jubilee Hills</option>
                          <option value="Banjara Hills">Banjara Hills</option>
                          <option value="Gachibowli">Gachibowli</option>
                          <option value="Kondapur">Kondapur</option>
                          <option value="Madhapur">Madhapur</option>
                          <option value="Begumpet">Begumpet</option>
                          <option value="Secunderabad">Secunderabad</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Postal Zip Code *</label>
                        <input
                          type="text"
                          required
                          value={addressZip}
                          onChange={(e) => setAddressZip(e.target.value)}
                          placeholder="e.g. 500033"
                          className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Street Line / Plot / Landmark *</label>
                      <input
                        type="text"
                        required
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        placeholder="e.g. Plot 42, Road No 10, Near Park Gates"
                        className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-colors flex items-center gap-1.5"
                    >
                      {addressSuccess ? (
                        <>
                          <Check size={12} className="text-emerald-600 stroke-[3px]" />
                          <span>Address Added</span>
                        </>
                      ) : (
                        <span>Add Address</span>
                      )}
                    </button>
                  </form>
                </div>

                {/* List book */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">Addresses Logbook</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentUser?.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="border border-neutral-900 bg-black p-4 rounded-xl flex flex-col justify-between h-28"
                      >
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] uppercase tracking-widest font-bold text-gold">{addr.tag}</span>
                            <button
                              onClick={() => handleDeleteAddress(addr.id)}
                              className="text-neutral-500 hover:text-red-500 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                          <p className="text-[11px] text-neutral-450 leading-relaxed font-light line-clamp-2">
                            {addr.line}, {addr.area}
                          </p>
                        </div>
                        <span className="text-[9px] text-neutral-600">Telangana {addr.postalCode}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* T4: FAVORITES LIST */}
            {activeTab === "wishlist" && (
              <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                  Favorites Wishlist
                </h2>

                {wishlist.length === 0 ? (
                  <div className="text-center py-10 space-y-2">
                    <Heart size={24} className="text-neutral-700 mx-auto" />
                    <p className="text-xs text-neutral-500 italic">No favorite designs saved yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlist.map((p) => {
                      const discountAmount = p.price * (p.discountPercentage / 100);
                      const finalPrice = p.flashSalePrice || (p.price - discountAmount);
                      return (
                        <div
                          key={p.id}
                          className="border border-neutral-900 bg-black p-4 rounded-xl flex gap-3.5 relative group hover:border-neutral-800 transition-colors"
                        >
                          <img src={p.images[0]} alt={p.name} className="w-14 h-18 object-cover rounded bg-neutral-900" />
                          <div className="flex-1 flex flex-col justify-between py-0.5 text-xs font-light">
                            <div>
                              <p className="text-[9px] text-neutral-500 uppercase tracking-widest">{p.storeName}</p>
                              <p className="font-semibold text-white truncate max-w-[150px]">{p.name}</p>
                              <p className="text-neutral-400 font-bold mt-1">₹{finalPrice.toLocaleString("en-IN")}</p>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                              <button
                                onClick={() => handleAddToCart(p)}
                                className="bg-white hover:bg-neutral-250 text-black text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded flex items-center gap-1 transition-colors"
                              >
                                <ShoppingBag size={10} />
                                <span>Bag</span>
                              </button>
                              <button
                                onClick={() => toggleWishlist(p)}
                                className="text-neutral-500 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

          </section>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
