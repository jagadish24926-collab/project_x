"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getProducts, getStores } from "@/lib/db";
import { Product, Store } from "@/lib/types";
import { Search, ArrowRight, Star, Clock, MapPin, Sparkles, ShieldCheck, Heart, ChevronLeft, ChevronRight, Zap, RefreshCw, StarIcon, Award, ShieldAlert, CreditCard, Headphones } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [searchVal, setSearchVal] = useState("");
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const p = await getProducts();
      const s = await getStores();
      setProducts(p);
      setStores(s);
    };
    fetchData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  // Static Categories matching the design image (10 items)
  const categories = [
    { name: "Men", image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=120&q=80", link: "/shop?gender=Men" },
    { name: "Women", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=120&q=80", link: "/shop?gender=Women" },
    { name: "Kids", image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=120&q=80", link: "/shop?category=Kids+Fashion" },
    { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=120&q=80", link: "/shop?category=Ethnic+Wear" },
    { name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=120&q=80", link: "/shop?category=Footwear" },
    { name: "Accessories", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=120&q=80", link: "/shop?category=Accessories" },
    { name: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=120&q=80", link: "/shop?category=Accessories&type=Bags" },
    { name: "Watches", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=120&q=80", link: "/shop?category=Accessories&type=Watches" },
    { name: "New Arrivals", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=120&q=80", link: "/shop?filter=newArrival" },
    { name: "Sale", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=120&q=80", link: "/shop?filter=discount" }
  ];

  // Static Featured Stores matching the design image (5 items)
  const featuredStores = [
    { name: "Fashion Hub", rating: 4.8, products: "1200+ Products", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", link: "/stores/store-dapper" },
    { name: "Ethnic Villa", rating: 4.7, products: "950+ Products", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80", link: "/stores/store-zari" },
    { name: "Urban Tribe", rating: 4.8, products: "1100+ Products", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80", link: "/stores/store-dapper" },
    { name: "Street Style", rating: 4.5, products: "850+ Products", image: "https://images.unsplash.com/photo-1528255671579-01b9e182ed1d?w=400&q=80", link: "/stores/store-thread" },
    { name: "Miss Boutique", rating: 4.7, products: "700+ Products", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80", link: "/stores/store-aura" }
  ];

  // Static Trending Now matching the design image (6 items)
  const trendingNow = [
    { id: "prod-shirt-1", name: "Black Formal Shirt", store: "Fashion Hub", price: 799, originalPrice: 1299, discount: "38% OFF", rating: 4.6, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&q=80", delivery: "Delivery Today" },
    { id: "prod-dress-1", name: "Floral Dress", store: "Miss Boutique", price: 1199, originalPrice: 1799, discount: "33% OFF", rating: 4.6, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80", delivery: "Delivery Today" },
    { id: "prod-jacket-1", name: "Denim Jacket", store: "Urban Tribe", price: 1299, originalPrice: 1999, discount: "35% OFF", rating: 4.6, image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=300&q=80", delivery: "Delivery Today" },
    { id: "prod-kurta-1", name: "Printed Kurta", store: "Ethnic Villa", price: 999, originalPrice: 1599, discount: "38% OFF", rating: 4.7, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=300&q=80", delivery: "Delivery Today" },
    { id: "prod-tshirt-1", name: "Oversized T-Shirt", store: "Street Style", price: 549, originalPrice: 899, discount: "39% OFF", rating: 4.5, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&q=80", delivery: "Delivery Today" },
    { id: "prod-loafer-1", name: "Sneakers White", store: "Urban Tribe", price: 1999, originalPrice: 2999, discount: "33% OFF", rating: 4.6, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&q=80", delivery: "Delivery Today" }
  ];

  // Static Best Sellers matching the design image (6 items)
  const bestSellers = [
    { id: "prod-linen-1", name: "Linen Shirt", store: "Fashion Hub", price: 899, originalPrice: 1299, rating: 4.5, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&q=80" },
    { id: "prod-shirt-2", name: "Striped Shirt", store: "Urban Tribe", price: 699, originalPrice: 1199, rating: 4.6, image: "https://images.unsplash.com/photo-1620012253295-c05518e99309?w=300&q=80" },
    { id: "prod-kurta-2", name: "Cotton Kurta", store: "Ethnic Villa", price: 899, originalPrice: 1499, rating: 4.7, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=300&q=80" },
    { id: "prod-cargo-1", name: "Cargo Pants", store: "Street Style", price: 999, originalPrice: 1599, rating: 4.5, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=80" },
    { id: "prod-saree-1", name: "Saree", store: "Miss Boutique", price: 1499, originalPrice: 2299, rating: 4.8, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80" },
    { id: "prod-hoodie-1", name: "Hoodie", store: "Urban Tribe", price: 899, originalPrice: 1299, rating: 4.6, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&q=80" }
  ];

  // Static Reviews matching the design image (4 items)
  const customerReviews = [
    { name: "Rahul Sharma", rating: 5, comment: "Amazing collection and super fast delivery! Got my order on the same day. Highly recommended!", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80" },
    { name: "Priya Verma", rating: 5, comment: "Quality is top-notch and prices are very reasonable. Oz is my new go-to fashion store.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80" },
    { name: "Arjun Patel", rating: 5, comment: "Easy returns and great customer support. Love shopping on Oz!", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80" },
    { name: "Neha Reddy", rating: 5, comment: "Finally a platform that brings all the best stores of Hyderabad together.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-800 pb-20 md:pb-0">
      <Header />

      {/* 1. HERO BANNER */}
      <section className="relative w-full overflow-hidden bg-[#0c0c0c] min-h-[350px] md:min-h-[480px] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-right md:bg-center opacity-85" 
          style={{ backgroundImage: `url('/oz_hero_banner.png')` }}
        />
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
          <div className="max-w-xl space-y-4 md:space-y-6 text-left">
            <span className="text-[#e5b842] uppercase tracking-[0.25em] text-[10px] md:text-xs font-bold block">
              Fashion that defines you
            </span>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-semibold tracking-wide text-white leading-tight">
              STYLE. QUALITY.<br />
              DELIVERED TODAY.
            </h1>
            <p className="text-neutral-300 text-xs md:text-sm tracking-wide font-light max-w-md">
              Explore the best fashion from Hyderabad's top stores.
            </p>
            
            {/* Features checkmarks */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[10px] md:text-xs text-neutral-200">
              <span className="flex items-center gap-1.5 font-light">
                <Zap size={13} className="text-[#e5b842] fill-[#e5b842]" /> Same Day Delivery
              </span>
              <span className="flex items-center gap-1.5 font-light">
                <RefreshCw size={12} className="text-[#e5b842]" /> Easy Returns
              </span>
              <span className="flex items-center gap-1.5 font-light">
                <Star size={13} className="text-[#e5b842] fill-[#e5b842]" /> Top Rated Stores
              </span>
            </div>

            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-neutral-900 text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-md transition-all duration-300"
              >
                <span>Shop Now</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentHeroSlide === idx ? "bg-[#e5b842] w-6" : "bg-neutral-600/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. CATEGORY ICONS */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-5 md:grid-cols-10 gap-4 md:gap-6">
            {categories.map((cat) => (
              <Link 
                key={cat.name} 
                href={cat.link} 
                className="flex flex-col items-center gap-2 text-center group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border border-neutral-100 bg-neutral-50 relative flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350"
                  />
                </div>
                <span className="text-[10px] md:text-xs font-medium text-neutral-700 group-hover:text-[#e5b842] transition-colors whitespace-nowrap">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SAME DAY DELIVERY BANNER */}
      <section className="py-2.5 bg-white border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[#e5b842] shrink-0 shadow-sm">
              <Zap size={15} className="fill-[#e5b842]" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Same Day Delivery</h4>
              <p className="text-[10px] text-neutral-500">Order within <span className="font-semibold text-neutral-700">2h 30m</span> and get it today!</p>
            </div>
          </div>
          <Link
            href="/shop"
            className="bg-black hover:bg-neutral-900 text-white text-[10px] font-bold uppercase tracking-wider px-5 py-2 rounded transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* 4. FEATURED STORES */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-neutral-950 uppercase">Featured Stores</h2>
            </div>
            <Link 
              href="/stores" 
              className="text-xs font-semibold tracking-wider text-neutral-500 hover:text-[#e5b842] flex items-center gap-1 group"
            >
              View all stores <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {featuredStores.map((store) => (
              <Link 
                key={store.name} 
                href={store.link} 
                className="group bg-white border border-neutral-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-neutral-200 transition-all duration-300"
              >
                <div className="h-28 md:h-36 relative overflow-hidden bg-neutral-50">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                    <h3 className="font-serif text-sm md:text-base font-medium truncate">{store.name}</h3>
                    <div className="flex items-center justify-between mt-1 text-[9px] text-neutral-300 font-light">
                      <span className="flex items-center gap-0.5 bg-black/50 px-1 py-0.5 rounded">
                        <Star size={8} className="fill-[#e5b842] stroke-[#e5b842]" /> {store.rating}
                      </span>
                      <span>{store.products}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRENDING NOW */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-neutral-950 uppercase">Trending Now</h2>
            </div>
            <Link 
              href="/shop?filter=trending" 
              className="text-xs font-semibold tracking-wider text-neutral-500 hover:text-[#e5b842] flex items-center gap-1 group"
            >
              View all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {trendingNow.map((product) => (
              <Link 
                key={product.id} 
                href={`/shop/${product.id}`} 
                className="group bg-white border border-neutral-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between relative"
              >
                {/* Wishlist Heart Icon (Top Right) */}
                <button className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-neutral-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart size={14} />
                </button>

                <div className="aspect-[3/4] relative overflow-hidden bg-neutral-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {product.discount && (
                    <div className="absolute top-2.5 left-2.5 bg-[#e5b842] text-black text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                      {product.discount}
                    </div>
                  )}
                </div>

                <div className="p-3 space-y-1.5 bg-white">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-neutral-450 uppercase tracking-wider">{product.store}</span>
                    <h3 className="text-xs font-medium text-neutral-900 truncate group-hover:text-[#e5b842] transition-colors">
                      {product.name}
                    </h3>
                  </div>

                  {/* Pricing info */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-neutral-900">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Rating & Same-Day delivery info */}
                  <div className="border-t border-neutral-100 pt-2 flex items-center justify-between text-[9px] text-neutral-500">
                    <span className="flex items-center gap-0.5">
                      <Star size={10} className="fill-[#e5b842] stroke-[#e5b842]" /> {product.rating}
                    </span>
                    <span className="flex items-center gap-0.5 text-emerald-600 font-medium">
                      <Zap size={9} className="fill-emerald-600" /> {product.delivery}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROMOTION BANNER GRID (3 Cards) */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Banner 1: New Arrivals */}
            <div className="relative h-44 rounded-lg overflow-hidden bg-neutral-950 group shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80"
                alt="New Arrivals"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-6 space-y-1 text-white">
                <span className="text-[#e5b842] text-[9px] uppercase tracking-wider font-bold">New Arrivals</span>
                <h3 className="font-serif text-lg font-medium leading-tight">Fresh Styles<br />Just For You</h3>
                <div className="pt-2">
                  <Link href="/shop?filter=newArrival" className="inline-flex items-center gap-1 text-[9px] bg-white text-black px-3 py-1.5 rounded uppercase tracking-wider font-bold hover:bg-[#e5b842] hover:text-black transition-colors">
                    Explore
                  </Link>
                </div>
              </div>
            </div>

            {/* Banner 2: Sale Discount */}
            <div className="relative h-44 rounded-lg overflow-hidden bg-neutral-950 group shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80"
                alt="Up to 50% Off"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-6 space-y-1 text-white">
                <span className="text-[#e5b842] text-[9px] uppercase tracking-wider font-bold">Limited Offer</span>
                <h3 className="font-serif text-lg font-medium leading-tight">Up to 50% Off<br />On Best Sellers</h3>
                <div className="pt-2">
                  <Link href="/shop?filter=discount" className="inline-flex items-center gap-1 text-[9px] bg-white text-black px-3 py-1.5 rounded uppercase tracking-wider font-bold hover:bg-[#e5b842] hover:text-black transition-colors">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Banner 3: Top Brands */}
            <div className="relative h-44 rounded-lg overflow-hidden bg-neutral-950 group shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80"
                alt="Top Brands"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-6 space-y-1 text-white">
                <span className="text-[#e5b842] text-[9px] uppercase tracking-wider font-bold">Top Brands</span>
                <h3 className="font-serif text-lg font-medium leading-tight">Premium Quality<br />Great Prices</h3>
                <div className="pt-2">
                  <Link href="/stores" className="inline-flex items-center gap-1 text-[9px] bg-white text-black px-3 py-1.5 rounded uppercase tracking-wider font-bold hover:bg-[#e5b842] hover:text-black transition-colors">
                    Explore
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. BEST SELLERS */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-neutral-950 uppercase">Best Sellers</h2>
            </div>
            <Link 
              href="/shop?filter=bestseller" 
              className="text-xs font-semibold tracking-wider text-neutral-500 hover:text-[#e5b842] flex items-center gap-1 group"
            >
              View all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {bestSellers.map((product) => (
              <Link 
                key={product.id} 
                href={`/shop/${product.id}`} 
                className="group bg-white border border-neutral-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between relative"
              >
                {/* Wishlist Heart Icon (Top Right) */}
                <button className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-neutral-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart size={14} />
                </button>

                <div className="aspect-[3/4] relative overflow-hidden bg-neutral-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                </div>

                <div className="p-3 space-y-1.5 bg-white">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-neutral-450 uppercase tracking-wider">{product.store}</span>
                    <h3 className="text-xs font-medium text-neutral-900 truncate group-hover:text-[#e5b842] transition-colors">
                      {product.name}
                    </h3>
                  </div>

                  {/* Pricing info */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-neutral-900">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Rating & Same-Day delivery info */}
                  <div className="border-t border-neutral-100 pt-2 flex items-center justify-between text-[9px] text-neutral-500">
                    <span className="flex items-center gap-0.5">
                      <Star size={10} className="fill-[#e5b842] stroke-[#e5b842]" /> {product.rating}
                    </span>
                    <span className="flex items-center gap-0.5 text-neutral-400 font-light">
                      <Clock size={10} /> Same-Day
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY SHOP WITH OZ? */}
      <section className="py-12 bg-neutral-50/50 border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-neutral-950 uppercase">Why Shop With Oz?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center p-4 space-y-2 bg-white rounded-lg border border-neutral-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#e5b842]/10 flex items-center justify-center text-[#e5b842] mb-1">
                <Zap size={18} className="fill-[#e5b842]" />
              </div>
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Same Day Delivery</h3>
              <p className="text-[10px] text-neutral-500">Super fast delivery direct to your Hyderabad doorstep.</p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center p-4 space-y-2 bg-white rounded-lg border border-neutral-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#e5b842]/10 flex items-center justify-center text-[#e5b842] mb-1">
                <RefreshCw size={18} />
              </div>
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Easy Returns</h3>
              <p className="text-[10px] text-neutral-500">No hassle 7 days return and exchange policy.</p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center p-4 space-y-2 bg-white rounded-lg border border-neutral-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#e5b842]/10 flex items-center justify-center text-[#e5b842] mb-1">
                <Award size={18} />
              </div>
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Top Rated Stores</h3>
              <p className="text-[10px] text-neutral-500">Shop curated collections from premium local boutiques.</p>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col items-center text-center p-4 space-y-2 bg-white rounded-lg border border-neutral-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#e5b842]/10 flex items-center justify-center text-[#e5b842] mb-1">
                <CreditCard size={18} />
              </div>
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Secure Payments</h3>
              <p className="text-[10px] text-neutral-500">100% safe, encrypted and secure transactions.</p>
            </div>

            {/* Feature 5 */}
            <div className="flex flex-col items-center text-center p-4 space-y-2 bg-white rounded-lg border border-neutral-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#e5b842]/10 flex items-center justify-center text-[#e5b842] mb-1">
                <Headphones size={18} />
              </div>
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">24/7 Support</h3>
              <p className="text-[10px] text-neutral-500">Our dedicated support concierge is here to help.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 9. WHAT OUR CUSTOMERS SAY (Reviews) */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-neutral-950 uppercase">What Our Customers Say</h2>
            </div>
            <Link 
              href="/stories" 
              className="text-xs font-semibold tracking-wider text-neutral-500 hover:text-[#e5b842] flex items-center gap-1 group"
            >
              View all reviews <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {customerReviews.map((review) => (
              <div 
                key={review.name} 
                className="bg-white border border-neutral-100 rounded-lg p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#e5b842] stroke-[#e5b842]" />
                    ))}
                  </div>
                  <p className="text-neutral-600 text-[11px] leading-relaxed font-light italic">
                    "{review.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-neutral-100 pt-3.5">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-8 h-8 rounded-full object-cover border border-neutral-200"
                  />
                  <span className="text-xs font-semibold text-neutral-800">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <MobileNav />
    </div>
  );
}
