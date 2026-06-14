"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getStoreById, getProducts } from "@/lib/db";
import { Store, Product } from "@/lib/types";
import { Star, Clock, MapPin, Search, ArrowLeft, ShieldCheck, Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function StoreDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [store, setStore] = useState<Store | null>(null);
  const [storeProducts, setStoreProducts] = useState<Product[]>([]);
  
  // Boutique Catalog Search & Filtering
  const [catalogSearch, setCatalogSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const loadStoreData = async () => {
      const s = await getStoreById(id);
      if (s) {
        setStore(s);
        
        // Load products belonging to this store
        const allProducts = await getProducts();
        const p = allProducts.filter((item) => item.storeId === s.id);
        setStoreProducts(p);
      }
    };
    loadStoreData();
  }, [id]);

  if (!store) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
        <div className="font-serif text-2xl tracking-[0.25em] animate-pulse text-gold">OZ BOUTIQUE</div>
        <p className="text-neutral-500 text-xs tracking-wider">Loading boutique profile...</p>
      </div>
    );
  }

  // Categories present inside this store
  const storeCategories = ["All", ...Array.from(new Set(storeProducts.map((p) => p.category)))];

  const filteredCatalog = storeProducts.filter((p) => {
    if (catalogSearch && !p.name.toLowerCase().includes(catalogSearch.toLowerCase()) && !p.description.toLowerCase().includes(catalogSearch.toLowerCase())) {
      return false;
    }
    if (selectedCategory !== "All" && p.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      {/* Parallax cover banner */}
      <section className="relative h-64 sm:h-80 overflow-hidden border-b border-neutral-900 bg-neutral-950">
        <img
          src={store.coverBanner}
          alt={store.name}
          className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute top-6 left-6 z-10">
          <Link href="/stores" className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white uppercase tracking-widest bg-black/60 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-full">
            <ArrowLeft size={12} />
            <span>All Boutiques</span>
          </Link>
        </div>
      </section>

      {/* Store Information Profile Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 w-full mb-12">
        <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 gold-glow">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <img
              src={store.logo}
              alt={store.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-neutral-800 object-cover bg-black flex-shrink-0"
            />
            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-light text-white">{store.name}</h1>
              <p className="text-xs text-neutral-400 flex items-center justify-center sm:justify-start gap-1 font-light leading-relaxed">
                <MapPin size={12} className="text-gold" />
                <span>{store.location}</span>
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-xs font-light text-neutral-500 pt-1">
                <div className="flex items-center gap-1 text-white">
                  <Star size={11} className="fill-gold stroke-gold" />
                  <span className="font-medium">{store.rating}</span>
                  <span>({store.reviewCount} reviews)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock size={11} className="text-gold" />
                  <span>{store.deliveryTimings}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Boutique Contact Panel */}
          <div className="w-full md:w-auto border-t md:border-t-0 md:border-l border-neutral-900 pt-6 md:pt-0 md:pl-8 flex flex-col gap-3.5 sm:flex-row md:flex-col">
            <a
              href={`https://wa.me/${store.contactInfo.whatsapp.replace(/\s+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-gold/40 text-white text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-all"
            >
              <Phone size={12} className="text-gold" />
              <span>WhatsApp Concierge</span>
            </a>
            <div className="text-[10px] text-neutral-500 font-light text-center md:text-left space-y-1">
              <p className="flex items-center gap-1 justify-center md:justify-start">
                <ShieldCheck size={12} className="text-gold" />
                <span>Oz Verified Boutique</span>
              </p>
              <p className="text-[9px] text-neutral-600">Return Policy: {store.returnPolicy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Boutique */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 w-full">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">About the Boutique</h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            {store.about}
          </p>
        </div>
      </section>

      {/* Catalog Listing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 w-full flex-1 space-y-8">
        <div className="border-b border-neutral-900 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-serif text-2xl font-light tracking-wide text-white">Boutique Collection</h2>
            <p className="text-neutral-500 text-xs font-light tracking-wider mt-1">Browse and order directly for same-day delivery.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Catalog search */}
            <div className="flex items-center bg-neutral-950 border border-neutral-800 rounded-full px-3 py-1.5 w-full sm:w-60">
              <Search size={12} className="text-neutral-500 mr-2" />
              <input
                type="text"
                placeholder="Search collection..."
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                className="bg-transparent border-0 text-xs text-white focus:outline-none w-full"
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-2.5 overflow-x-auto max-w-full pb-1">
              {storeCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-[10px] uppercase tracking-wider rounded-full border transition-colors flex-shrink-0 ${
                    selectedCategory === cat
                      ? "border-gold bg-gold text-black font-semibold"
                      : "border-neutral-800 text-neutral-400 bg-neutral-950 hover:border-neutral-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredCatalog.length === 0 ? (
          <div className="text-center py-16 bg-neutral-950 border border-neutral-900 rounded-2xl space-y-3">
            <Search size={24} className="text-neutral-600 mx-auto" />
            <p className="font-serif text-lg font-light text-neutral-400">No matching designs found</p>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto">Try clearing search filters to explore this boutique's catalog.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredCatalog.map((product) => {
              const discountAmount = product.price * (product.discountPercentage / 100);
              const finalPrice = product.flashSalePrice || (product.price - discountAmount);
              return (
                <Link
                  key={product.id}
                  href={`/shop/${product.id}`}
                  className="group flex flex-col bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-xl overflow-hidden transition-all duration-300"
                >
                  <div className="aspect-[3/4] relative overflow-hidden bg-neutral-900">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    />
                    {product.discountPercentage > 0 && (
                      <div className="absolute top-3 left-3 bg-black/85 backdrop-blur-md border border-gold/40 text-gold text-[9px] font-semibold px-2 py-0.5 rounded-full">
                        {product.discountPercentage}% OFF
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-medium text-white truncate group-hover:text-gold transition-colors">{product.name}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-semibold text-white">₹{finalPrice.toLocaleString("en-IN")}</span>
                        {product.discountPercentage > 0 && (
                          <span className="text-[10px] text-neutral-500 line-through">₹{product.price.toLocaleString("en-IN")}</span>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-neutral-900/50 mt-4 pt-3 flex items-center justify-between text-[9px] text-neutral-500">
                      <span className="flex items-center gap-0.5">
                        <Star size={10} className="fill-gold stroke-gold" />
                        <span>{product.rating}</span>
                      </span>
                      <span className="text-gold font-medium">View Design</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
      <MobileNav />
    </div>
  );
}
