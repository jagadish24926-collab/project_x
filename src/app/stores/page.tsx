"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getStores } from "@/lib/db";
import { Store } from "@/lib/types";
import { HYDERABAD_AREAS } from "@/lib/mockData";
import { Star, Clock, MapPin, Search, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchStores = async () => {
      const s = await getStores();
      setStores(s);
    };
    fetchStores();
  }, []);

  const filteredStores = stores.filter((store) => {
    // Search
    if (searchQuery) {
      const matchName = store.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchAbout = store.about.toLowerCase().includes(searchQuery.toLowerCase());
      const matchLoc = store.location.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchName && !matchAbout && !matchLoc) return false;
    }

    // Neighborhood Area
    if (selectedArea !== "All" && !store.location.toLowerCase().includes(selectedArea.toLowerCase())) {
      return false;
    }

    // Only approved stores are displayed to customers
    return store.approved;
  });

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      {/* Hero Header */}
      <section className="bg-neutral-950 border-b border-neutral-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} />
            Exclusive Partners
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-light tracking-wide">
            Hyderabad's Premium Boutiques
          </h1>
          <p className="text-neutral-500 text-xs font-light tracking-wider max-w-md mx-auto">
            Discover artisanal and designer collections curated from Jubilee Hills, Banjara Hills, and Gachibowli.
          </p>
        </div>
      </section>

      {/* Main Listing Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-10">
        
        {/* Search & Area Filter Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-neutral-950 border border-neutral-900 rounded-2xl p-4 gap-4">
          {/* Search bar */}
          <div className="flex items-center bg-black border border-neutral-800 rounded-full px-4 py-2 w-full md:max-w-sm">
            <Search size={14} className="text-neutral-500 mr-2" />
            <input
              type="text"
              placeholder="Search boutiques by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 text-xs text-white focus:outline-none w-full"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-neutral-500 hover:text-white text-[10px] uppercase tracking-wider font-semibold">Clear</button>
            )}
          </div>

          {/* Area filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedArea("All")}
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase border transition-colors ${
                selectedArea === "All"
                  ? "border-gold bg-gold text-black font-semibold"
                  : "border-neutral-800 text-neutral-400 bg-neutral-950 hover:border-neutral-600"
              }`}
            >
              All Areas
            </button>
            {HYDERABAD_AREAS.slice(0, 5).map((area) => (
              <button
                key={area}
                onClick={() => setSelectedArea(area)}
                className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase border transition-colors ${
                  selectedArea === area
                    ? "border-gold bg-gold text-black font-semibold"
                    : "border-neutral-800 text-neutral-400 bg-neutral-950 hover:border-neutral-600"
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Boutiques grid */}
        {filteredStores.length === 0 ? (
          <div className="text-center py-20 bg-neutral-950 border border-neutral-900 rounded-2xl space-y-4">
            <MapPin size={32} className="text-gold/30 mx-auto" />
            <p className="font-serif text-xl font-light text-neutral-400">No boutiques found in this area</p>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto">
              We couldn't find any approved boutiques matching your search or location filters.
            </p>
            <button
              onClick={() => { setSelectedArea("All"); setSearchQuery(""); }}
              className="bg-white text-black text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full"
            >
              View All Boutiques
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStores.map((store) => (
              <Link
                key={store.id}
                href={`/stores/${store.id}`}
                className="group flex flex-col bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Cover Photo */}
                <div className="h-48 relative overflow-hidden bg-neutral-900">
                  <img
                    src={store.coverBanner}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 mix-blend-luminosity group-hover:mix-blend-normal opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
                  
                  {/* Rating indicator */}
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-full flex items-center gap-1 text-[10px] text-white">
                    <Star size={10} className="fill-gold stroke-gold" />
                    <span>{store.rating} ({store.reviewCount})</span>
                  </div>
                </div>

                {/* Details Card */}
                <div className="p-6 relative -mt-8 bg-neutral-950 rounded-t-2xl flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={store.logo}
                        alt={`${store.name} Logo`}
                        className="w-12 h-12 rounded-full border border-neutral-800 object-cover bg-black"
                      />
                      <div>
                        <h3 className="font-serif text-xl font-light text-white group-hover:text-gold transition-colors">{store.name}</h3>
                        <p className="text-[10px] text-neutral-500 flex items-center gap-1 mt-0.5">
                          <MapPin size={10} />
                          <span>{store.location}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-400 font-light leading-relaxed line-clamp-3">
                      {store.about}
                    </p>
                  </div>

                  <div className="border-t border-neutral-900 mt-6 pt-4 flex items-center justify-between text-[10px] text-neutral-500 font-light">
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-gold" />
                      <span>{store.deliveryTimings}</span>
                    </span>
                    <span className="text-gold group-hover:underline flex items-center gap-0.5">
                      Enter Boutique <ArrowRight size={10} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
