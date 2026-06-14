"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getProducts, getStores } from "@/lib/db";
import { Product, Store } from "@/lib/types";
import { categoriesList } from "@/lib/mockData";
import { Search, ArrowRight, Star, Clock, MapPin, Sparkles, Percent, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [searchVal, setSearchVal] = useState("");
  
  // Carousel slide state
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "ROYAL ETHNIC EDIT",
      subtitle: "Handcrafted Zardozi & Raw Silks",
      tagline: "Exclusive Jubilee Hills Boutiques",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200",
      link: "/shop?category=Ethnic+Wear"
    },
    {
      title: "MULBERRY SILK DRESSES",
      subtitle: "Bespoke Evening & Fusion Wear",
      tagline: "Vibrant Banjara Hills Ateliers",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200",
      link: "/shop?gender=Women"
    },
    {
      title: "CLASSIC ITALIAN COTTONS",
      subtitle: "Super 120s Tailored Menswear",
      tagline: "Gachibowli Financial District Bespoke",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200",
      link: "/shop?gender=Men"
    }
  ];

  useEffect(() => {
    const fetchData = async () => {
      const p = await getProducts();
      const s = await getStores();
      setProducts(p);
      setStores(s);
    };
    fetchData();

    // Auto-rotate hero slide every 5 seconds
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const trendingProducts = products.filter((p) => p.trending);
  const bestSellers = products.filter((p) => p.bestseller);
  const flashDeals = products.filter((p) => p.flashSale);
  const featuredStores = stores.filter((s) => s.featured);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      {/* Promotional Notification Ribbon */}
      <div className="bg-gradient-to-r from-gold/30 via-neutral-900 to-gold/30 border-y border-gold/15 py-2 px-4 text-center text-[10px] tracking-[0.2em] font-light uppercase text-gold flex items-center justify-center gap-2">
        <Tag size={12} className="animate-pulse" />
        <span>Festive Sale: Use Code <strong className="text-white font-semibold">WELCOMEGOLD</strong> for 10% Off. Express 3-Hour Delivery Active!</span>
      </div>

      {/* Pantaloons-style full-width Slideshow Carousel */}
      <section className="relative h-[65vh] sm:h-[80vh] w-full overflow-hidden border-b border-neutral-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center mix-blend-luminosity"
            style={{ backgroundImage: `url('${heroSlides[currentSlide].image}')` }}
          ></motion.div>
        </AnimatePresence>

        {/* Soft shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

        {/* Slide contents */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6 z-10">
            <span className="text-gold uppercase tracking-[0.3em] text-[9px] sm:text-[10px] font-bold block">
              {heroSlides[currentSlide].tagline}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-wide text-white leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm tracking-widest font-light uppercase">
              {heroSlides[currentSlide].subtitle}
            </p>
            
            <div className="pt-4">
              <Link
                href={heroSlides[currentSlide].link}
                className="inline-flex items-center gap-1 bg-white hover:bg-neutral-200 text-black text-[10px] sm:text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full transition-all duration-300"
              >
                <span>Explore Edit</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Carousel Arrow Controllers */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-white/10 bg-black/45 text-white hover:text-gold hover:border-gold/30 transition-colors hidden sm:block"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-white/10 bg-black/45 text-white hover:text-gold hover:border-gold/30 transition-colors hidden sm:block"
        >
          <ChevronRight size={18} />
        </button>

        {/* Slide Bullet Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentSlide === idx ? "bg-gold w-6" : "bg-neutral-600"
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* Global Search Bar (Convenient overlay block) */}
      <section className="bg-neutral-950 py-8 px-4 border-b border-neutral-900">
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex items-center border border-white/10 bg-black rounded-full p-1.5 focus-within:border-gold transition-colors duration-300">
          <div className="pl-4 text-neutral-500">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Search raw silks, coordinate sets, linen shirts, or Jubilee Hills stores..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-transparent border-0 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-0 py-2.5 px-3"
          />
          <button type="submit" className="bg-gold hover:bg-gold-hover text-black text-[10px] font-bold px-6 py-2.5 rounded-full transition-colors uppercase tracking-widest">
            Search
          </button>
        </form>
      </section>

      {/* Curved categories grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="text-gold uppercase tracking-[0.25em] text-[9px] font-bold">Discover Collections</span>
          <h2 className="font-serif text-3xl font-light text-white">Curated Categories</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesList.map((cat) => (
            <Link key={cat.name} href={`/shop?category=${encodeURIComponent(cat.name)}`} className="group flex flex-col items-center gap-3 bg-neutral-950 border border-neutral-900 hover:border-gold/20 p-4 rounded-2xl transition-all duration-350">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-neutral-850 relative bg-neutral-900 flex-shrink-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-400 group-hover:text-gold transition-colors text-center">{cat.name.replace("'s Fashion", "")}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Styled Grid Edits (Wedding / Atelier Splits) */}
      <section className="py-12 bg-neutral-950 border-y border-neutral-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Box 1: Festive Couture */}
          <div className="relative h-72 rounded-2xl overflow-hidden border border-neutral-900 group">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"
              alt="Festive couture"
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-102 transition-all duration-750"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-center p-8 space-y-3 max-w-sm">
              <span className="text-gold text-[9px] uppercase tracking-widest font-bold">The Festive Edit</span>
              <h3 className="font-serif text-2xl text-white font-light tracking-wide leading-tight">Hyderabad Bridal & Wedding Store</h3>
              <p className="text-[10px] text-neutral-500 font-light">Explore Banarasi silks and raw silk lehengas tailored by hand.</p>
              <div className="pt-2">
                <Link href="/shop?category=Ethnic+Wear" className="inline-flex items-center gap-1 text-[10px] text-white hover:text-gold uppercase tracking-widest font-bold">
                  <span>Shop Store</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>

          {/* Box 2: Western Minimalists */}
          <div className="relative h-72 rounded-2xl overflow-hidden border border-neutral-900 group">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800"
              alt="Atelier selects"
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-102 transition-all duration-750"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-center p-8 space-y-3 max-w-sm">
              <span className="text-gold text-[9px] uppercase tracking-widest font-bold">Boutique Ateliers</span>
              <h3 className="font-serif text-2xl text-white font-light tracking-wide leading-tight">Modern Minimalist Coordinates</h3>
              <p className="text-[10px] text-neutral-500 font-light">Mulberry silk slip gowns and breathable coordinates from Aura.</p>
              <div className="pt-2">
                <Link href="/shop?gender=Women" className="inline-flex items-center gap-1 text-[10px] text-white hover:text-gold uppercase tracking-widest font-bold">
                  <span>Explore Atelier</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boutique Directories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-gold uppercase tracking-[0.25em] text-[9px] font-bold">Partner Boutiques</span>
            <h2 className="font-serif text-3xl font-light text-white mt-1">Featured Hyderabad Stores</h2>
          </div>
          <Link href="/stores" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-gold flex items-center gap-1 group">
            Explore All Stores <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredStores.map((store) => (
            <Link key={store.id} href={`/stores/${store.id}`} className="group bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-2xl overflow-hidden transition-all duration-300">
              <div className="h-44 relative overflow-hidden bg-neutral-900">
                <img
                  src={store.coverBanner}
                  alt={store.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 mix-blend-luminosity group-hover:mix-blend-normal opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4 bg-black/85 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-full flex items-center gap-1 text-[10px] text-white">
                  <Star size={10} className="fill-gold stroke-gold" />
                  <span>{store.rating}</span>
                </div>
              </div>
              <div className="p-6 relative -mt-8 bg-neutral-950 rounded-t-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <img src={store.logo} alt="logo" className="w-11 h-11 rounded-full object-cover border border-neutral-800" />
                  <div>
                    <h3 className="font-serif text-lg font-light text-white group-hover:text-gold transition-colors">{store.name}</h3>
                    <p className="text-[9px] text-neutral-500 flex items-center gap-0.5">
                      <MapPin size={9} />
                      <span>{store.location.split(",")[0]}</span>
                    </p>
                  </div>
                </div>
                <p className="text-xs text-neutral-450 font-light leading-relaxed line-clamp-2">{store.about}</p>
                <div className="border-t border-neutral-900 pt-4 flex justify-between items-center text-[10px] text-neutral-500 font-light">
                  <span className="flex items-center gap-1"><Clock size={11} className="text-gold" /> {store.deliveryTimings}</span>
                  <span className="text-gold font-bold">Enter</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-gold uppercase tracking-[0.25em] text-[9px] font-bold">Trending Styles</span>
            <h2 className="font-serif text-3xl font-light text-white mt-1">What's Hot</h2>
          </div>
          <Link href="/shop?filter=trending" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-gold flex items-center gap-1 group">
            Shop All Trends <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product) => {
            const discountAmount = product.price * (product.discountPercentage / 100);
            const finalPrice = product.flashSalePrice || (product.price - discountAmount);
            return (
              <Link key={product.id} href={`/shop/${product.id}`} className="group bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between">
                <div className="aspect-[3/4] relative overflow-hidden bg-neutral-900">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {product.discountPercentage > 0 && (
                    <div className="absolute top-3 left-3 bg-black/85 border border-gold/30 text-gold text-[9px] font-bold px-2 py-0.5 rounded-full">
                      -{product.discountPercentage}%
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{product.storeName}</span>
                  <h3 className="text-xs font-medium text-white truncate group-hover:text-gold transition-colors">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">₹{finalPrice.toLocaleString("en-IN")}</span>
                    {product.discountPercentage > 0 && (
                      <span className="text-[10px] text-neutral-500 line-through">₹{product.price.toLocaleString("en-IN")}</span>
                    )}
                  </div>
                  <div className="border-t border-neutral-900/50 pt-2 flex items-center justify-between text-[9px] text-neutral-500 font-light">
                    <span className="flex items-center gap-0.5"><Star size={10} className="fill-gold stroke-gold" /> {product.rating}</span>
                    <span className="flex items-center gap-1"><Clock size={10} className="text-gold" /> Same-Day</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flash Deals banner */}
      {flashDeals.length > 0 && (
        <section className="py-12 bg-neutral-950 border-y border-neutral-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl font-light text-white">Hyperlocal Flash Deals</h3>
              <div className="text-[10px] text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-widest">
                <Clock size={11} className="text-gold animate-pulse" />
                <span>Ends in: 03h : 44m</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {flashDeals.slice(0, 3).map((product) => {
                const discountAmount = product.price * (product.discountPercentage / 100);
                const finalPrice = product.flashSalePrice || (product.price - discountAmount);
                return (
                  <Link key={product.id} href={`/shop/${product.id}`} className="group flex bg-black border border-neutral-900 hover:border-gold/30 rounded-xl overflow-hidden transition-all duration-300">
                    <div className="w-1/3 aspect-[3/4] relative overflow-hidden bg-neutral-900">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-gold text-black text-[9px] font-bold px-1.5 py-0.5 rounded">-{product.discountPercentage}%</div>
                    </div>
                    <div className="w-2/3 p-4 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{product.storeName}</span>
                        <h4 className="text-xs font-semibold text-white truncate mt-1 group-hover:text-gold transition-colors">{product.name}</h4>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs font-bold text-white">₹{finalPrice.toLocaleString("en-IN")}</span>
                          <span className="text-[10px] text-neutral-500 line-through">₹{product.price.toLocaleString("en-IN")}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-neutral-500">
                        <Clock size={12} className="text-gold" />
                        <span>{product.deliveryEstimate}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <MobileNav />
    </div>
  );
}
