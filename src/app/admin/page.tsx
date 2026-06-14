"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getStores, getProducts, getOrders, saveStore, saveProduct, deleteProduct, saveOrder } from "@/lib/db";
import { Store, Product, Order, OrderStatus } from "@/lib/types";
import { useApp } from "@/context/AppContext";
import { LayoutDashboard, Store as StoreIcon, Package, ShoppingBag, Plus, Trash2, Shield, AlertCircle, Eye, Star, CreditCard, DollarSign, Percent, UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const { currentUser } = useApp();

  // Tab state
  const [activeTab, setActiveTab] = useState<"overview" | "stores" | "products" | "orders">("overview");

  // Data states
  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Add Product form state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdStore, setNewProdStore] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdDiscount, setNewProdDiscount] = useState("0");
  const [newProdCategory, setNewProdCategory] = useState("Ethnic Wear");
  const [newProdGender, setNewProdGender] = useState<"Men" | "Women" | "Unisex">("Women");
  const [newProdMaterial, setNewProdMaterial] = useState("100% Organic Silk");
  const [newProdStock, setNewProdStock] = useState("10");
  const [newProdImage, setNewProdImage] = useState("");

  const loadAllData = async () => {
    const s = await getStores();
    const p = await getProducts();
    const o = await getOrders();
    setStores(s);
    setProducts(p);
    setOrders(o);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Calculations
  const grossSales = orders
    .filter((o) => o.status === "Delivered" || o.paymentStatus === "Paid")
    .reduce((acc, o) => acc + o.total, 0);

  const totalCommission = grossSales * 0.15; // 15% platform commission

  const pendingStoresCount = stores.filter((s) => !s.approved).length;
  const activeOrdersCount = orders.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled").length;

  // Approve/Reject Store Handler
  const handleApproveStore = async (storeId: string, approved: boolean) => {
    const storeToUpdate = stores.find((s) => s.id === storeId);
    if (storeToUpdate) {
      const updated = { ...storeToUpdate, approved };
      await saveStore(updated);
      await loadAllData();
    }
  };

  // Delete Product Handler
  const handleDeleteProduct = async (prodId: string) => {
    if (confirm("Are you sure you want to remove this product from the marketplace?")) {
      await deleteProduct(prodId);
      await loadAllData();
    }
  };

  // Add Product Submit
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdStore || !newProdPrice || !newProdImage) {
      alert("Please fill all required fields");
      return;
    }

    const selectedStore = stores.find((s) => s.id === newProdStore);
    if (!selectedStore) return;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      storeId: selectedStore.id,
      storeName: selectedStore.name,
      name: newProdName,
      description: `Premium hand-selected item from ${selectedStore.name}. Crafted from ${newProdMaterial}. Tailored to fit elegantly.`,
      price: Number(newProdPrice),
      discountPercentage: Number(newProdDiscount),
      images: [newProdImage],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "Luxury Black", hex: "#000000" },
        { name: "Pure Gold", hex: "#D4AF37" }
      ],
      material: newProdMaterial,
      deliveryEstimate: "Same-day delivery (within 3 hours)",
      rating: 5.0,
      reviewCount: 1,
      stock: Number(newProdStock),
      category: newProdCategory,
      gender: newProdGender,
      trending: false,
      bestseller: false,
      newArrival: true,
      sponsored: false,
      flashSale: false
    };

    await saveProduct(newProduct);
    await loadAllData();
    
    // Clear state
    setNewProdName("");
    setNewProdPrice("");
    setNewProdDiscount("0");
    setNewProdImage("");
    setIsAddModalOpen(false);
  };

  // Update Order Status Handler
  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const orderToUpdate = orders.find((o) => o.id === orderId);
    if (orderToUpdate) {
      const updated = { ...orderToUpdate, status };
      if (status === "Delivered") {
        updated.paymentStatus = "Paid";
      }
      await saveOrder(updated);
      await loadAllData();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1 space-y-10">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-900 pb-4 gap-4">
          <div>
            <h1 className="font-serif text-3xl font-light text-white tracking-wide">Oz Platform Administrator</h1>
            <p className="text-neutral-500 text-xs font-light tracking-wider mt-1">Supervise boutique partners, audit commission margins, and coordinate logistics.</p>
          </div>
          
          <div className="bg-neutral-900 border border-neutral-850 px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
            <Shield size={12} className="text-gold" />
            <span>Platform Root Admin Access</span>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-neutral-900 text-xs font-light uppercase tracking-wider gap-8">
          <button
            onClick={() => setActiveTab("overview")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "overview" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <LayoutDashboard size={14} />
            <span>Marketplace Overview</span>
          </button>
          <button
            onClick={() => setActiveTab("stores")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "stores" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <StoreIcon size={14} />
            <span>Boutiques Onboarding ({pendingStoresCount} Pending)</span>
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "products" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <Package size={14} />
            <span>Global Inventory ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-4 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "orders" ? "border-gold text-gold font-semibold" : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <ShoppingBag size={14} />
            <span>Customer Orders ({orders.length})</span>
          </button>
        </div>

        {/* Contents */}
        <div className="pt-4">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-10">
              
              {/* Analytics metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 gold-glow">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center justify-between">
                    <span>Gross Sales Volume</span>
                    <DollarSign size={14} className="text-gold" />
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">₹{grossSales.toLocaleString("en-IN")}</p>
                  <p className="text-[9px] text-neutral-600">Calculated from confirmed transactions.</p>
                </div>

                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2 gold-glow">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center justify-between">
                    <span>Oz Share (15% Split)</span>
                    <Percent size={14} className="text-gold" />
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-gold">₹{totalCommission.toLocaleString("en-IN")}</p>
                  <p className="text-[9px] text-neutral-600">Total split commission earned.</p>
                </div>

                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center justify-between">
                    <span>Active Dispatches</span>
                    <ShoppingBag size={14} className="text-gold" />
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{activeOrdersCount}</p>
                  <p className="text-[9px] text-neutral-600">Orders currently en route to customers.</p>
                </div>

                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-2">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center justify-between">
                    <span>Active Boutiques</span>
                    <StoreIcon size={14} className="text-gold" />
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{stores.filter(s => s.approved).length}</p>
                  <p className="text-[9px] text-neutral-600">Active storefronts in Jubilee/Banjara Hills.</p>
                </div>
              </div>

              {/* Rider Logistics & Commission Splits grids */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Logistics Rider Status */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-4 lg:col-span-2">
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">
                    Concierge Courier Status logs
                  </h3>
                  
                  <div className="space-y-4">
                    {orders.filter(o => o.status !== "Delivered" && o.status !== "Cancelled").slice(-3).map((o) => (
                      <div key={o.id} className="border border-neutral-900 bg-black p-4 rounded-xl flex items-center justify-between text-xs font-light">
                        <div className="space-y-1">
                          <p className="font-semibold text-white font-mono">{o.id}</p>
                          <p className="text-[10px] text-neutral-500">Boutique: <strong className="text-gold">{o.storeName}</strong> • Destination: {o.shippingAddress.split(",")[1]?.trim()}</p>
                          <p className="text-[9px] text-neutral-600">Concierge Rider: Ramesh Kumar (Activa TS-09-EF-4321) • OTP: <strong className="text-white font-bold">{o.deliveryOtp}</strong></p>
                        </div>
                        <div className="text-right">
                          <span className="bg-gold/10 text-gold text-[8px] font-extrabold px-2 py-0.5 rounded-full border border-gold/20 uppercase">{o.status}</span>
                        </div>
                      </div>
                    ))}
                    {orders.filter(o => o.status !== "Delivered" && o.status !== "Cancelled").length === 0 && (
                      <p className="text-xs text-neutral-600 italic py-4">No active dispatches are currently in route.</p>
                    )}
                  </div>
                </div>

                {/* Quick Boutique Status */}
                <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 space-y-4 lg:col-span-1">
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-white border-b border-neutral-900 pb-3">Boutique Node statuses</h3>
                  <div className="space-y-3">
                    {stores.map((s) => (
                      <div key={s.id} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <img src={s.logo} alt="logo" className="w-8 h-8 rounded-full object-cover border border-neutral-850" />
                          <div>
                            <p className="font-medium text-white">{s.name}</p>
                            <p className="text-[9px] text-neutral-500">{s.location.split(",")[0]}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleApproveStore(s.id, !s.approved)}
                          className={`text-[8px] font-extrabold px-2 py-0.5 rounded uppercase ${
                            s.approved ? "bg-emerald-950/60 text-emerald-400 border border-emerald-900" : "bg-red-950/60 text-red-400 border border-red-900"
                          }`}
                        >
                          {s.approved ? "Approved" : "Pending"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB: STORES LIST */}
          {activeTab === "stores" && (
            <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 overflow-x-auto">
              <table className="w-full text-left text-xs font-light border-collapse">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
                    <th className="py-3 px-4">Boutique detail</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Rating</th>
                    <th className="py-3 px-4">Approval status</th>
                    <th className="py-3 px-4 text-right">Onboarding action</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((s) => (
                    <tr key={s.id} className="border-b border-neutral-900/50 hover:bg-neutral-900/10">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img src={s.logo} alt="logo" className="w-10 h-10 rounded-full object-cover border border-neutral-850" />
                        <div>
                          <p className="font-semibold text-white text-sm">{s.name}</p>
                          <p className="text-[9px] text-neutral-500 font-mono">{s.id}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-neutral-350">{s.location}</td>
                      <td className="py-3 px-4 text-gold font-medium flex items-center gap-0.5 mt-3">
                        <Star size={10} className="fill-gold" />
                        <span>{s.rating}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          s.approved ? "bg-emerald-950 text-emerald-450 border border-emerald-900" : "bg-red-950 text-red-450 border border-red-900"
                        }`}>
                          {s.approved ? "Active Storefront" : "Suspended / Inactive"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleApproveStore(s.id, !s.approved)}
                          className={`text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 rounded transition-all ${
                            s.approved ? "border border-red-900 text-red-400 hover:bg-red-950" : "bg-white text-black hover:bg-neutral-200"
                          }`}
                        >
                          {s.approved ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB: GLOBAL PRODUCTS */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <p className="text-xs text-neutral-500 font-light">Inventory manager listing items across all boutiques.</p>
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
                      <th className="py-3 px-4">Design item</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Boutique Brand</th>
                      <th className="py-3 px-4">Original price</th>
                      <th className="py-3 px-4">Stock level</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-neutral-900/50 hover:bg-neutral-900/10">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-9 h-12 rounded object-cover border border-neutral-850" />
                          <div>
                            <p className="font-semibold text-white">{p.name}</p>
                            <p className="text-[9px] text-neutral-500 font-mono">{p.id}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-neutral-400">{p.category} ({p.gender})</td>
                        <td className="py-3 px-4 text-gold font-medium">{p.storeName}</td>
                        <td className="py-3 px-4 text-white font-semibold">₹{p.price.toLocaleString("en-IN")}</td>
                        <td className="py-3 px-4 font-bold text-neutral-300">{p.stock} units</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 border border-neutral-900 hover:border-red-950 hover:text-red-500 rounded transition-all inline-flex items-center"
                          >
                            <Trash2 size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: GLOBAL ORDERS */}
          {activeTab === "orders" && (
            <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 overflow-x-auto">
              <table className="w-full text-left text-xs font-light border-collapse">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
                    <th className="py-3 px-4">Order Node</th>
                    <th className="py-3 px-4">Store Brand</th>
                    <th className="py-3 px-4">Customer Detail</th>
                    <th className="py-3 px-4">Total Fee</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Verification OTP</th>
                    <th className="py-3 px-4 text-right">Logistics Status Override</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice().reverse().map((o) => (
                    <tr key={o.id} className="border-b border-neutral-900/50 hover:bg-neutral-900/10">
                      <td className="py-4 px-4 font-mono font-bold text-white text-sm">{o.id}</td>
                      <td className="py-4 px-4 text-gold font-medium">{o.storeName}</td>
                      <td className="py-4 px-4">
                        <p className="text-white font-semibold">{o.customerName}</p>
                        <p className="text-[10px] text-neutral-500 truncate max-w-[150px]">{o.shippingAddress}</p>
                      </td>
                      <td className="py-4 px-4 text-white font-bold">₹{o.total.toLocaleString("en-IN")}</td>
                      <td className="py-4 px-4 space-y-1">
                        <span className="font-semibold text-neutral-300 block">{o.paymentMethod}</span>
                        <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded block w-fit ${
                          o.paymentStatus === "Paid" ? "bg-emerald-950 text-emerald-400 border border-emerald-900" : "bg-red-950 text-red-400 border border-red-900"
                        }`}>{o.paymentStatus}</span>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-white text-sm">{o.deliveryOtp}</td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex justify-end gap-2.5 items-center">
                          <select
                            value={o.status}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                            className="bg-neutral-900 border border-neutral-850 text-white text-[11px] px-2.5 py-1.5 rounded focus:outline-none focus:border-gold"
                          >
                            <option value="Order Placed">Order Placed</option>
                            <option value="Store Accepted">Store Accepted</option>
                            <option value="Preparing">Preparing</option>
                            <option value="Packed">Packed</option>
                            <option value="Rider Assigned">Rider Assigned</option>
                            <option value="Picked Up">Picked Up</option>
                            <option value="Out For Delivery">Out For Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>

                          <button
                            onClick={() => router.push(`/tracking?id=${o.id}`)}
                            className="p-1.5 border border-neutral-800 hover:border-white rounded text-neutral-500 hover:text-white"
                          >
                            <Eye size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </main>

      {/* ADD CREATION FORM MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-neutral-900 w-full max-w-lg rounded-3xl p-6 sm:p-8 space-y-6 gold-glow max-h-[90vh] overflow-y-auto font-light">
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
              <h3 className="font-serif text-xl font-light text-white">Upload New Creation</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-500 hover:text-white text-xs uppercase tracking-wider font-semibold">Close</button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. Silk Zari Saree"
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Select Boutique *</label>
                  <select
                    required
                    value={newProdStore}
                    onChange={(e) => setNewProdStore(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  >
                    <option value="">-- Choose boutique --</option>
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} ({s.location.split(",")[0]})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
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
                    value={newProdGender}
                    onChange={(e) => setNewProdGender(e.target.value as any)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Fabric Material</label>
                  <input
                    type="text"
                    value={newProdMaterial}
                    onChange={(e) => setNewProdMaterial(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Original Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Discount (%)</label>
                  <input
                    type="number"
                    value={newProdDiscount}
                    onChange={(e) => setNewProdDiscount(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Stock Count</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(e.target.value)}
                    className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Image URL *</label>
                <input
                  type="text"
                  required
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full bg-black border border-neutral-850 rounded-lg py-2 px-3 focus:outline-none focus:border-gold"
                />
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
