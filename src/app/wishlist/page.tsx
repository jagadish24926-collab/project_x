"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { useApp } from "@/context/AppContext";
import { Heart, ShoppingBag, Trash2, Clock, Star } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useApp();

  const handleAddToCart = (product: any) => {
    // Pick first size and color as default
    const sz = product.sizes.length > 0 ? product.sizes[0] : "Free";
    const cl = product.colors.length > 0 ? product.colors[0] : { name: "Default", hex: "#000000" };
    addToCart(product, sz, cl, 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        <h1 className="font-serif text-3xl font-light tracking-wide text-white mb-10 border-b border-neutral-900 pb-4">
          Saved Favorites
        </h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-24 border border-neutral-900 bg-neutral-950 rounded-3xl space-y-6 max-w-xl mx-auto w-full my-auto">
            <Heart size={42} className="text-gold/40 mx-auto" />
            <div className="space-y-2">
              <h2 className="font-serif text-xl font-light text-neutral-300">Your wishlist is empty</h2>
              <p className="text-xs text-neutral-600 max-w-xs mx-auto leading-relaxed">
                Save your favorite boutique creations to view them later or order for same-day delivery.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-block bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors"
            >
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlist.map((product) => {
              const discountAmount = product.price * (product.discountPercentage / 100);
              const finalPrice = product.flashSalePrice || (product.price - discountAmount);
              return (
                <div
                  key={product.id}
                  className="group flex flex-col bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-xl overflow-hidden transition-all duration-300 relative"
                >
                  {/* Image Block */}
                  <div className="aspect-[3/4] relative overflow-hidden bg-neutral-900">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    />
                    
                    {/* Delete Icon */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 bg-black/80 backdrop-blur-md hover:bg-red-900 p-2 rounded-full border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
                      title="Remove"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>

                  {/* Details Block */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{product.storeName}</span>
                      <h3 className="text-xs font-medium text-white truncate mt-1 group-hover:text-gold transition-colors">
                        <Link href={`/shop/${product.id}`}>{product.name}</Link>
                      </h3>
                      <p className="text-xs font-semibold text-white mt-1">₹{finalPrice.toLocaleString("en-IN")}</p>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-white hover:bg-neutral-250 text-black text-[9px] font-bold uppercase tracking-widest py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
                    >
                      <ShoppingBag size={11} />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
