"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getStores, getProducts, getOrders, saveStore, saveProduct, deleteProduct, saveOrder } from "@/lib/db";
import { Store, Product, Order, OrderStatus } from "@/lib/types";
import { useApp } from "@/context/AppContext";
import { Store as StoreIcon, Package, ShoppingBag, Plus, Trash2, CheckCircle2, ChevronRight, DollarSign, BarChart3, Settings, Edit, Star, Clock, AlertCircle } from "lucide-react";

export default function StoreDashboard() {
  const { refreshOrders } = useApp();

  // Active Store being managed (for sandbox simulation)
  const [selectedStoreId, setSelectedStoreId] = useState("store-zari");
  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Tab State
  const [activeTab, setActiveTab] = useState<"analytics" | "inventory" | "orders" | "settings">("analytics");

  // Settings Form States
  const [storeName, setStoreName] = useState("");
  const [storeLogo, setStoreLogo] = useState("");
  const [storeBanner, setStoreBanner] = useState("");
  const [storeAbout, setStoreAbout] = useState("");
  const [storeLocation, setStoreLocation] = useState("");
  const [storeTimings, setStoreTimings] = useState("");
  const [storeReturn, setStoreReturn] = useState("");
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Add Product Form States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodDiscount, setProdDiscount] = useState("0");
  const [prodCategory, setProdCategory] = useState("Ethnic Wear");
  const [prodGender, setProdGender] = useState<"Men" | "Women" | "Unisex">("Women");
  const [prodMaterial, setProdMaterial] = useState("Pure Handloom Cotton");
  const [prodStock, setProdStock] = useState("10");
  const [prodImage, setProdImage] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodImagesText, setProdImagesText] = useState("");
  const [selectedSizes, setSelectedSizes] = useState<string[]>(["S", "M", "L", "XL"]);
  const [prodColorsText, setProdColorsText] = useState("Luxury Black, Luxury Gold");
  const [prodDeliveryEstimate, setProdDeliveryEstimate] = useState("Same-day delivery (within 3 hours)");

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const loadStoreDashboardData = async () => {
    const s = await getStores();
    const p = await getProducts();
    const o = await getOrders();
    setStores(s);

    // Filter products and orders belonging to selected store
    const storeProducts = p.filter((item) => item.storeId === selectedStoreId);
    setProducts(storeProducts);

    const storeOrders = o.filter((item) => item.storeId === selectedStoreId);
    setOrders(storeOrders);

    // Set settings inputs
    const activeStore = s.find((item) => item.id === selectedStoreId);
    if (activeStore) {
      setStoreName(activeStore.name);
      setStoreLogo(activeStore.logo);
      setStoreBanner(activeStore.coverBanner);
      setStoreAbout(activeStore.about);
      setStoreLocation(activeStore.location);
      setStoreTimings(activeStore.deliveryTimings);
      setStoreReturn(activeStore.returnPolicy);
    }
  };

  useEffect(() => {
    loadStoreDashboardData();
  }, [selectedStoreId]);

  // Calculations
  const grossSales = orders
    .filter((o) => o.status === "Delivered" || o.paymentStatus === "Paid")
    .reduce((acc, o) => acc + o.total, 0);

  const platformFee = grossSales * 0.15; // 15% Oz commission
  const netEarnings = grossSales - platformFee;

  const itemsSold = orders
    .filter((o) => o.status === "Delivered")
    .reduce((acc, o) => acc + o.items.reduce((sum, item) => sum + item.quantity, 0), 0);

  const activeOrders = orders.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled");

  // Save Settings Handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const storeToUpdate = stores.find((s) => s.id === selectedStoreId);
    if (storeToUpdate) {
      const updated: Store = {
        ...storeToUpdate,
        name: storeName,
        logo: storeLogo,
        coverBanner: storeBanner,
        about: storeAbout,
        location: storeLocation,
        deliveryTimings: storeTimings,
        returnPolicy: storeReturn
      };

      await saveStore(updated);
      setSettingsSuccess(true);
      setTimeout(() => setSettingsSuccess(false), 3000);
      await loadStoreDashboardData();
    }
  };

  // Add Product Handler
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice) {
      alert("Please fill in all required fields.");
      return;
    }

    const currentStore = stores.find((s) => s.id === selectedStoreId);
    if (!currentStore) return;

    // Process multiple images
    const imagesList = prodImagesText
      ? prodImagesText.split(/[\n,]+/).map(img => img.trim()).filter(Boolean)
      : [prodImage || "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"];

    // Process custom colors mapping
    const colorsList = prodColorsText.split(",").map(c => {
      const name = c.trim();
      const lower = name.toLowerCase();
      let hex = "#000000";
      if (lower.includes("white")) hex = "#ffffff";
      else if (lower.includes("gold")) hex = "#D4AF37";
      else if (lower.includes("red")) hex = "#EF4444";
      else if (lower.includes("blue")) hex = "#3B82F6";
      else if (lower.includes("green")) hex = "#10B981";
      else if (lower.includes("beige") || lower.includes("cream")) hex = "#F5F5DC";
      else if (lower.includes("pink")) hex = "#EC4899";
      else if (lower.includes("yellow")) hex = "#FBBF24";
      else if (lower.includes("grey") || lower.includes("gray")) hex = "#6B7280";
      else if (lower.includes("orange")) hex = "#F97316";
      return { name, hex };
    }).filter(c => c.name.length > 0);

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      storeId: currentStore.id,
      storeName: currentStore.name,
      name: prodName,
      description: prodDesc || `Luxury selection from ${currentStore.name}. Crafted from ${prodMaterial}. Handcrafted in Hyderabad.`,
      price: Number(prodPrice),
      discountPercentage: Number(prodDiscount),
      images: imagesList,
      sizes: selectedSizes.length > 0 ? selectedSizes : ["S", "M", "L", "XL"],
      colors: colorsList.length > 0 ? colorsList : [{ name: "Luxury Black", hex: "#000000" }],
      material: prodMaterial,
      deliveryEstimate: prodDeliveryEstimate,
      rating: 5.0,
      reviewCount: 1,
      stock: Number(prodStock),
      category: prodCategory,
      gender: prodGender,
      trending: false,
      bestseller: false,
      newArrival: true,
      sponsored: false,
      flashSale: false
    };

    await saveProduct(newProduct);
    await loadStoreDashboardData();

    // Reset Form
    setProdName("");
    setProdPrice("");
    setProdDiscount("0");
    setProdImage("");
    setProdDesc("");
    setProdImagesText("");
    setSelectedSizes(["S", "M", "L", "XL"]);
    setProdColorsText("Luxury Black, Luxury Gold");
    setProdDeliveryEstimate("Same-day delivery (within 3 hours)");
    setIsAddModalOpen(false);
  };

  // Delete Product Handler
  const handleDeleteProduct = async (prodId: string) => {
    if (confirm("Are you sure you want to remove this product from your boutique catalog?")) {
      await deleteProduct(prodId);
      await loadStoreDashboardData();
    }
  };

  // Alter Stock Handler
  const handleStockAlter = async (product: Product, delta: number) => {
    const updated = {
      ...product,
      stock: Math.max(0, product.stock + delta)
    };
    await saveProduct(updated);
    await loadStoreDashboardData();
  };

  // Progress Order Status Handler
  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const loadedOrders = await getOrders();
    const orderToUpdate = loadedOrders.find((o) => o.id === orderId);
    if (orderToUpdate) {
      orderToUpdate.status = status;
      if (status === "Delivered") {
        orderToUpdate.paymentStatus = "Paid";
      }

      const { saveOrder: dbSaveOrder } = await import("@/lib/db");
      await dbSaveOrder(orderToUpdate);
      await loadStoreDashboardData();
      await refreshOrders();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1 space-y-10">
        
        {/* Selector and Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-900 pb-4 gap-4">
          <div>
            <h1 className="font-serif text-3xl font-light text-white tracking-wide">Boutique Desk</h1>
            <p className="text-neutral-500 text-xs font-light tracking-wider mt-1">Manage catalog listings and same-day express dispatches.</p>
          </div>

          {/* Boutique Switcher (Sandbox simulation convenience) */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Boutique Node:</span>
            <select
              value={selectedStoreId}
              onChange={(e) => setSelectedStoreId(e.target.value)}
              className="bg-neutral-900 border border-neutral-850 text-white text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-gold"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.location.split(",")[0]})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-neutral-900 text-xs font-light uppercase tracking-wider gap-8">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "analytics" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <BarChart3 size={14} />
            <span>Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab("inventory")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "inventory" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <Package size={14} />
            <span>Inventory ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "orders" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <ShoppingBag size={14} />
            <span>Orders ({activeOrders.length} Active)</span>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "settings" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <Settings size={14} />
            <span>Store Profile</span>
          </button>
        </div>

        {/* Tab contents */}
        <div className="pt-4">
          
          {/* T1: ANALYTICS OVERVIEW */}
          {activeTab === "analytics" && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Gross Sales */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 relative overflow-hidden gold-glow">
                  <div className="flex justify-between items-center text-neutral-500">
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Gross Sales Revenue</span>
                    <DollarSign size={16} className="text-gold" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white">₹{grossSales.toLocaleString("en-IN")}</p>
                  <p className="text-[9px] text-neutral-600">Sum of Paid & Delivered sales.</p>
                </div>

                {/* Net Earnings */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 relative overflow-hidden gold-glow">
                  <div className="flex justify-between items-center text-neutral-500">
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Net Payout (Oz -15%)</span>
                    <DollarSign size={16} className="text-gold" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-gold">₹{netEarnings.toLocaleString("en-IN")}</p>
                  <p className="text-[9px] text-neutral-600">Net margin after platform commission split.</p>
                </div>

                {/* Items Sold */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 relative overflow-hidden">
                  <div className="flex justify-between items-center text-neutral-500">
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Garments Handed Over</span>
                    <Package size={16} className="text-gold" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{itemsSold}</p>
                  <p className="text-[9px] text-neutral-600">Total count of items delivered.</p>
                </div>

                {/* Active Orders */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 relative overflow-hidden">
                  <div className="flex justify-between items-center text-neutral-500">
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Incoming Order Queue</span>
                    <ShoppingBag size={16} className="text-gold" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{activeOrders.length}</p>
                  <p className="text-[9px] text-neutral-600">Awaiting packaging or courier riders.</p>
                </div>

              </div>

              {/* Recent Active Queue list */}
              <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">Active Order dispatches</h3>
                {activeOrders.length === 0 ? (
                  <p className="text-xs text-neutral-600 italic">No pending customer orders in your queue.</p>
                ) : (
                  <div className="space-y-3">
                    {activeOrders.map((o) => (
                      <div key={o.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-900 pb-3 gap-4 text-xs font-light">
                        <div className="space-y-1">
                          <p className="font-semibold text-white font-mono">{o.id}</p>
                          <p className="text-[10px] text-neutral-500">{o.customerName} • {o.items.length} items • OTP: <strong className="text-white font-mono font-bold">{o.deliveryOtp}</strong></p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-gold/10 text-gold text-[8px] font-extrabold px-2 py-0.5 rounded uppercase border border-gold/25">{o.status}</span>
                          <button
                            onClick={() => setActiveTab("orders")}
                            className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-[9px] uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-lg flex items-center gap-0.5"
                          >
                            <span>Process</span>
                            <ChevronRight size={10} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* T2: INVENTORY LIST & CRUD */}
          {activeTab === "inventory" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <p className="text-xs text-neutral-500 font-light">Manage your listings, adjust stock counts, and upload new arrivals.</p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-gold hover:bg-gold-hover text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <Plus size={14} />
                  <span>Upload Design</span>
                </button>
              </div>

              <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 overflow-x-auto">
                <table className="w-full text-left text-xs font-light border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-900 text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
                      <th className="py-3 px-4">Design Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Catalog Price</th>
                      <th className="py-3 px-4">Stock Level</th>
                      <th className="py-3 px-4 text-right">Inventory Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-neutral-900/50 hover:bg-neutral-900/10">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-12 rounded object-cover border border-neutral-850" />
                          <div>
                            <p className="font-semibold text-white text-sm">{p.name}</p>
                            <p className="text-[10px] text-neutral-500 font-mono">{p.id}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-neutral-400">{p.category} ({p.gender})</td>
                        <td className="py-3 px-4 text-white font-semibold">₹{p.price.toLocaleString("en-IN")}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleStockAlter(p, -1)} className="w-5 h-5 rounded bg-neutral-900 border border-neutral-850 text-[10px] flex items-center justify-center">-</button>
                            <span className={`text-[11px] font-bold w-12 text-center ${p.stock <= 5 ? "text-red-500" : "text-emerald-500"}`}>{p.stock} units</span>
                            <button onClick={() => handleStockAlter(p, 1)} className="w-5 h-5 rounded bg-neutral-900 border border-neutral-850 text-[10px] flex items-center justify-center">+</button>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 border border-neutral-900 hover:border-red-950 hover:text-red-500 rounded transition-all inline-flex items-center"
                            title="Delete Item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* T3: ORDERS PROCESSOR */}
          {activeTab === "orders" && (
            <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 overflow-x-auto">
              {orders.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <AlertCircle size={24} className="text-neutral-700 mx-auto" />
                  <p className="text-xs text-neutral-500 italic">No customer orders placed at your boutique yet.</p>
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse font-light">
                  <thead>
                    <tr className="border-b border-neutral-900 text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
                      <th className="py-3 px-4">Order Node</th>
                      <th className="py-3 px-4">Garment Items</th>
                      <th className="py-3 px-4">Grand Total</th>
                      <th className="py-3 px-4">Recipient Destination</th>
                      <th className="py-3 px-4 text-right">Hyperlocal Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice().reverse().map((o) => (
                      <tr key={o.id} className="border-b border-neutral-900/50 hover:bg-neutral-900/10">
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <span className="font-bold font-mono text-white text-sm">{o.id}</span>
                            <span className="text-[8px] text-neutral-600 block">{new Date(o.createdAt).toLocaleString()}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 max-w-[200px]">
                          <div className="space-y-1">
                            {o.items.map((item) => (
                              <p key={`${item.product.id}-${item.selectedSize}`} className="text-neutral-350 truncate">
                                • {item.product.name} ({item.selectedSize}) x {item.quantity}
                              </p>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-white font-bold">₹{o.total.toLocaleString("en-IN")}</td>
                        <td className="py-4 px-4">
                          <p className="text-white font-medium">{o.customerName}</p>
                          <p className="text-[10px] text-neutral-500 truncate max-w-[150px]">{o.shippingAddress}</p>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex justify-end gap-2 items-center">
                            
                            {/* State transitions */}
                            {o.status === "Order Placed" && (
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, "Store Accepted")}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] uppercase tracking-widest px-3 py-2 rounded-lg transition-colors"
                              >
                                Accept Order
                              </button>
                            )}
                            
                            {o.status === "Store Accepted" && (
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, "Preparing")}
                                className="bg-gold hover:bg-gold-hover text-black font-bold text-[9px] uppercase tracking-widest px-3 py-2 rounded-lg transition-colors"
                              >
                                Start Preparing
                              </button>
                            )}

                            {o.status === "Preparing" && (
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, "Packed")}
                                className="bg-white hover:bg-neutral-250 text-black font-bold text-[9px] uppercase tracking-widest px-3 py-2 rounded-lg transition-colors"
                              >
                                Pack & Seal (Call Rider)
                              </button>
                            )}

                            {o.status === "Packed" && (
                              <span className="text-[9px] text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 bg-neutral-900 border border-neutral-850 px-3 py-2 rounded-lg">
                                <Clock size={11} className="text-gold animate-spin" />
                                <span>Awaiting rider pickup</span>
                              </span>
                            )}

                            {o.status !== "Order Placed" && o.status !== "Store Accepted" && o.status !== "Preparing" && o.status !== "Packed" && (
                              <span className="text-[9px] text-neutral-500 uppercase tracking-widest bg-neutral-900/60 border border-neutral-850 px-3 py-2 rounded-lg">
                                Status: {o.status}
                              </span>
                            )}

                            {o.status !== "Delivered" && o.status !== "Cancelled" && (
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, "Cancelled")}
                                className="p-2 border border-neutral-900 hover:border-red-950 text-neutral-600 hover:text-red-500 rounded transition-colors"
                                title="Cancel Order"
                              >
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* TAB: SETTINGS PROFILE EDIT */}
          {activeTab === "settings" && (
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                Boutique Settings Details
              </h2>

              <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Store Brand Name</label>
                    <input
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Hyderabad Location Address</label>
                    <input
                      type="text"
                      required
                      value={storeLocation}
                      onChange={(e) => setStoreLocation(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Logo URL</label>
                    <input
                      type="text"
                      required
                      value={storeLogo}
                      onChange={(e) => setStoreLogo(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Cover Banner URL</label>
                    <input
                      type="text"
                      required
                      value={storeBanner}
                      onChange={(e) => setStoreBanner(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Delivery Estimate Timings</label>
                    <input
                      type="text"
                      required
                      value={storeTimings}
                      onChange={(e) => setStoreTimings(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Returns policy</label>
                    <input
                      type="text"
                      required
                      value={storeReturn}
                      onChange={(e) => setStoreReturn(e.target.value)}
                      className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Boutique Brand Description</label>
                  <textarea
                    rows={4}
                    required
                    value={storeAbout}
                    onChange={(e) => setStoreAbout(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-xl py-2.5 px-3 focus:outline-none focus:border-gold resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-colors pt-2.5"
                >
                  {settingsSuccess ? "Updated successfully!" : "Update Store Info"}
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      {/* MODAL: ADD DESIGN */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-neutral-900 w-full max-w-lg rounded-3xl p-6 sm:p-8 space-y-6 gold-glow max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <h3 className="font-serif text-xl font-light text-white">Add boutique design item</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-500 hover:text-white text-xs uppercase tracking-wider font-semibold">Close</button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="e.g. Silk Zari Saree"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Fabric Material</label>
                  <input
                    type="text"
                    value={prodMaterial}
                    onChange={(e) => setProdMaterial(e.target.value)}
                    placeholder="e.g. 100% Raw Silk"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Product description custom input */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Product Description *</label>
                <textarea
                  rows={2}
                  required
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Describe the product details, fabric elegance, design highlights, fit details, etc..."
                  className="w-full bg-black border border-neutral-850 rounded-xl py-2 px-3 focus:outline-none focus:border-gold resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  >
                    <option value="Ethnic Wear">Ethnic Wear</option>
                    <option value="Women's Fashion">Women's Fashion</option>
                    <option value="Men's Fashion">Men's Fashion</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Gender</label>
                  <select
                    value={prodGender}
                    onChange={(e) => setProdGender(e.target.value as any)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Stock Count</label>
                  <input
                    type="number"
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Discount (%)</label>
                  <input
                    type="number"
                    value={prodDiscount}
                    onChange={(e) => setProdDiscount(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Multiple Pictures URLs input */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Product Picture URL(s) *</label>
                <textarea
                  rows={2}
                  required
                  value={prodImagesText}
                  onChange={(e) => setProdImagesText(e.target.value)}
                  placeholder="Paste main image URL. Paste multiple URLs separated by commas or newlines if you have multiple pictures."
                  className="w-full bg-black border border-neutral-850 rounded-xl py-2 px-3 focus:outline-none focus:border-gold resize-none"
                />
                <div className="flex gap-2 text-[9px] text-neutral-600 font-light mt-1 select-none">
                  <span>Presets:</span>
                  <button
                    type="button"
                    onClick={() => setProdImagesText("https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800, https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800")}
                    className="underline text-gold hover:text-white"
                  >
                    Multiple Dresses
                  </button>
                  <button
                    type="button"
                    onClick={() => setProdImagesText("https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800, https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=800")}
                    className="underline text-gold hover:text-white"
                  >
                    Multiple Suit Looks
                  </button>
                </div>
              </div>

              {/* Custom Sizes Selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Available Sizes</label>
                <div className="flex flex-wrap gap-3.5 pt-1.5">
                  {["XS", "S", "M", "L", "XL", "XXL", "7", "8", "9", "10"].map((sz) => (
                    <label key={sz} className="flex items-center gap-1.5 cursor-pointer text-xs select-none">
                      <input
                        type="checkbox"
                        checked={selectedSizes.includes(sz)}
                        onChange={() => handleSizeToggle(sz)}
                        className="accent-gold rounded cursor-pointer w-3.5 h-3.5"
                      />
                      <span className="text-white uppercase">{sz}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Custom Colors input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Colors List (Comma-separated)</label>
                  <input
                    type="text"
                    value={prodColorsText}
                    onChange={(e) => setProdColorsText(e.target.value)}
                    placeholder="e.g. Royal Gold, Ivory White, Black"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                {/* Custom Delivery Timings estimate */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Delivery Estimate</label>
                  <input
                    type="text"
                    value={prodDeliveryEstimate}
                    onChange={(e) => setProdDeliveryEstimate(e.target.value)}
                    placeholder="e.g. Same-day delivery (within 3 hours)"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white hover:bg-neutral-250 text-black text-[10px] font-bold uppercase tracking-widest py-3.5 rounded-full transition-colors pt-4"
              >
                Publish Design Listing
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <MobileNav />
    </div>
  );
}
