"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getProducts, getStores } from "@/lib/db";
import { Product, Store, ColorOption } from "@/lib/types";
import { Search, Star, Clock, Filter, X, Grid, List, ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URL Params
  const categoryParam = searchParams.get("category");
  const genderParam = searchParams.get("gender");
  const searchParam = searchParams.get("search");
  const storeParam = searchParams.get("store");
  const filterParam = searchParams.get("filter"); // e.g. "trending", "new"

  const [products, setProducts] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  
  // Filtering States
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "All");
  const [selectedGender, setSelectedGender] = useState<string>(genderParam || "All");
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [selectedColor, setSelectedColor] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<number>(100000); // Max price slider
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>("popular");
  
  const [searchVal, setSearchVal] = useState(searchParam || "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state with URL params changes
  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
    if (genderParam) setSelectedGender(genderParam);
    if (searchParam) setSearchVal(searchParam);
  }, [categoryParam, genderParam, searchParam]);

  useEffect(() => {
    const fetchData = async () => {
      const p = await getProducts();
      const s = await getStores();
      setProducts(p);
      setStores(s);
    };
    fetchData();
  }, []);

  // Unique Colors & Sizes from database for filters
  const allColors = ["All", "Black", "White", "Gold", "Crimson Red", "Blue", "Emerald Green", "Oatmeal Beige", "Brown"];
  const allSizes = ["All", "XS", "S", "M", "L", "XL", "XXL", "7", "8", "9", "10"];

  // Filter & Sort Logic
  const filteredProducts = products.filter((p) => {
    // Search
    if (searchVal) {
      const matchName = p.name.toLowerCase().includes(searchVal.toLowerCase());
      const matchDesc = p.description.toLowerCase().includes(searchVal.toLowerCase());
      const matchStore = p.storeName.toLowerCase().includes(searchVal.toLowerCase());
      const matchCat = p.category.toLowerCase().includes(searchVal.toLowerCase());
      if (!matchName && !matchDesc && !matchStore && !matchCat) return false;
    }
    
    // Category
    if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
    
    // Gender
    if (selectedGender !== "All" && p.gender !== selectedGender) return false;
    
    // Store
    if (storeParam && p.storeId !== storeParam) return false;

    // Filter type param (trending, new)
    if (filterParam === "trending" && !p.trending) return false;
    if (filterParam === "new" && !p.newArrival) return false;

    // Size
    if (selectedSize !== "All" && !p.sizes.includes(selectedSize)) return false;

    // Color
    if (selectedColor !== "All" && !p.colors.some((c) => c.name.toLowerCase().includes(selectedColor.toLowerCase()))) return false;

    // Price
    const discountAmount = p.price * (p.discountPercentage / 100);
    const price = p.flashSalePrice || (p.price - discountAmount);
    if (price > priceRange) return false;

    // Rating
    if (p.rating < minRating) return false;

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const getFinalPrice = (p: Product) => p.flashSalePrice || (p.price * (1 - p.discountPercentage / 100));

    if (sortBy === "price-asc") {
      return getFinalPrice(a) - getFinalPrice(b);
    }
    if (sortBy === "price-desc") {
      return getFinalPrice(b) - getFinalPrice(a);
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    if (sortBy === "newest") {
      return a.newArrival === b.newArrival ? 0 : a.newArrival ? -1 : 1;
    }
    // Default popular/trending
    return b.rating * b.reviewCount - a.rating * a.reviewCount;
  });

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedGender("All");
    setSelectedSize("All");
    setSelectedColor("All");
    setPriceRange(100000);
    setMinRating(0);
    setSearchVal("");
    router.push("/shop");
  };

  const categories = ["All", "Women's Fashion", "Men's Fashion", "Ethnic Wear", "Footwear", "Accessories", "Kids Fashion"];
  const genders = ["All", "Women", "Men", "Unisex", "Kids"];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      {/* Hero Banner Header */}
      <section className="bg-neutral-950 border-b border-neutral-900 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} />
            Concierge On-Demand Collections
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-light tracking-wide">
            {selectedCategory !== "All" ? selectedCategory : "Shop Designer Fashion"}
          </h1>
          <p className="text-neutral-500 text-xs font-light tracking-wider max-w-md mx-auto">
            Directly from Hyderabad's luxury boutiques. Verified authentic, delivered in under 3 hours.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar Filters - Desktop */}
        <aside className="hidden md:block w-64 space-y-8 sticky top-36 h-fit max-h-[80vh] overflow-y-auto pr-4 select-none">
          <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-white flex items-center gap-2">
              <Filter size={14} className="text-gold" />
              Filter By
            </h2>
            <button onClick={clearFilters} className="text-[10px] text-neutral-500 hover:text-white uppercase tracking-wider">
              Clear All
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Category</h3>
            <div className="space-y-1.5 text-xs font-light text-neutral-500">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`block text-left w-full hover:text-white transition-colors py-0.5 ${
                    selectedCategory === cat ? "text-gold font-medium" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Genders */}
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Gender</h3>
            <div className="space-y-1.5 text-xs font-light text-neutral-500">
              {genders.map((gen) => (
                <button
                  key={gen}
                  onClick={() => setSelectedGender(gen)}
                  className={`block text-left w-full hover:text-white transition-colors py-0.5 ${
                    selectedGender === gen ? "text-gold font-medium" : ""
                  }`}
                >
                  {gen}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              <span>Max Price</span>
              <span className="text-gold">₹{priceRange.toLocaleString("en-IN")}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="100000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-gold bg-neutral-900 h-1 rounded"
            />
            <div className="flex justify-between text-[9px] text-neutral-600">
              <span>₹2,000</span>
              <span>₹100,000</span>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Sizes</h3>
            <div className="flex flex-wrap gap-1.5">
              {allSizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2.5 py-1 border text-[10px] tracking-wider rounded uppercase transition-colors ${
                    selectedSize === sz
                      ? "border-gold bg-gold text-black font-semibold"
                      : "border-neutral-800 text-neutral-400 hover:border-neutral-600 bg-neutral-950"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Colors</h3>
            <div className="flex flex-wrap gap-1.5">
              {allColors.map((cl) => (
                <button
                  key={cl}
                  onClick={() => setSelectedColor(cl)}
                  className={`px-2.5 py-1 border text-[10px] rounded transition-colors ${
                    selectedColor === cl
                      ? "border-gold bg-gold text-black font-semibold"
                      : "border-neutral-800 text-neutral-400 hover:border-neutral-600 bg-neutral-950"
                  }`}
                >
                  {cl}
                </button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Store / Product Rating</h3>
            <div className="space-y-1.5 text-xs text-neutral-500 font-light">
              {[0, 4, 4.5, 4.8].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setMinRating(rate)}
                  className={`flex items-center gap-1.5 hover:text-white transition-colors py-0.5 ${
                    minRating === rate ? "text-gold font-medium" : ""
                  }`}
                >
                  <Star size={12} className={minRating === rate ? "fill-gold stroke-gold" : "stroke-neutral-500"} />
                  <span>{rate === 0 ? "All Ratings" : `${rate}+ Stars`}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <section className="flex-1 space-y-6">
          {/* Header toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center bg-neutral-950 border border-neutral-900 rounded-xl p-4 gap-4">
            <div className="text-neutral-400 text-xs font-light">
              Showing <span className="text-white font-medium">{sortedProducts.length}</span> luxury products
              {searchVal && <span> for "<span className="text-white font-medium">{searchVal}</span>"</span>}
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="md:hidden flex items-center gap-1 text-xs text-neutral-300 hover:text-gold border border-neutral-800 px-3 py-1.5 rounded-lg bg-neutral-900"
              >
                <Filter size={12} />
                <span>Filters</span>
              </button>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Sort By</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 text-white text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-gold"
                >
                  <option value="popular">Boutique Relevance</option>
                  <option value="newest">Newest Collections</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active filter tags */}
          <div className="flex flex-wrap gap-2 text-[10px] tracking-wider uppercase font-light">
            {selectedCategory !== "All" && (
              <span className="bg-neutral-900 text-white border border-neutral-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                Category: {selectedCategory}
                <X size={10} className="text-gold cursor-pointer" onClick={() => setSelectedCategory("All")} />
              </span>
            )}
            {selectedGender !== "All" && (
              <span className="bg-neutral-900 text-white border border-neutral-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                Gender: {selectedGender}
                <X size={10} className="text-gold cursor-pointer" onClick={() => setSelectedGender("All")} />
              </span>
            )}
            {selectedSize !== "All" && (
              <span className="bg-neutral-900 text-white border border-neutral-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                Size: {selectedSize}
                <X size={10} className="text-gold cursor-pointer" onClick={() => setSelectedSize("All")} />
              </span>
            )}
            {selectedColor !== "All" && (
              <span className="bg-neutral-900 text-white border border-neutral-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                Color: {selectedColor}
                <X size={10} className="text-gold cursor-pointer" onClick={() => setSelectedColor("All")} />
              </span>
            )}
            {minRating > 0 && (
              <span className="bg-neutral-900 text-white border border-neutral-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                Rating: {minRating}+ <Star size={8} className="fill-gold stroke-gold" />
                <X size={10} className="text-gold cursor-pointer" onClick={() => setMinRating(0)} />
              </span>
            )}
          </div>

          {/* Product Grid */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-neutral-950 border border-neutral-900 rounded-2xl space-y-4">
              <Sparkles size={32} className="text-gold/40 mx-auto" />
              <p className="font-serif text-xl font-light text-neutral-400">No Matching Creations Found</p>
              <p className="text-xs text-neutral-600 max-w-xs mx-auto leading-relaxed">
                We couldn't find items that match your current filter parameters. Try resetting filters.
              </p>
              <button
                onClick={clearFilters}
                className="bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {sortedProducts.map((product) => {
                const discountAmount = product.price * (product.discountPercentage / 100);
                const finalPrice = product.flashSalePrice || (product.price - discountAmount);
                return (
                  <Link
                    key={product.id}
                    href={`/shop/${product.id}`}
                    className="group flex flex-col bg-neutral-950 border border-neutral-900 hover:border-gold/30 rounded-xl overflow-hidden transition-all duration-300 relative"
                  >
                    {/* Image Block */}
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
                      {product.sponsored && (
                        <div className="absolute top-3 right-3 bg-black/85 backdrop-blur-md border border-white/5 text-white/50 text-[8px] tracking-widest uppercase px-2 py-0.5 rounded-full">
                          Sponsored
                        </div>
                      )}
                    </div>

                    {/* Details Block */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{product.storeName}</span>
                        <h3 className="text-xs font-medium text-white truncate mt-1 group-hover:text-gold transition-colors">{product.name}</h3>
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
                        <span className="flex items-center gap-1">
                          <Clock size={10} className="text-gold" />
                          <span>Same-Day</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Drawer filter popup */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)}></div>
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="relative w-80 max-w-md bg-black border-l border-neutral-900 h-full p-6 overflow-y-auto space-y-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-white">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)} className="text-neutral-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-2.5 pb-4 border-b border-neutral-900">
                <h3 className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400">Category</h3>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1 text-[10px] rounded border ${
                        selectedCategory === cat ? "border-gold bg-gold text-black font-medium" : "border-neutral-800 text-neutral-400 bg-neutral-950"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genders */}
              <div className="space-y-2.5 py-4 border-b border-neutral-900">
                <h3 className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400">Gender</h3>
                <div className="flex flex-wrap gap-1.5">
                  {genders.map((gen) => (
                    <button
                      key={gen}
                      onClick={() => setSelectedGender(gen)}
                      className={`px-2.5 py-1 text-[10px] rounded border ${
                        selectedGender === gen ? "border-gold bg-gold text-black font-medium" : "border-neutral-800 text-neutral-400 bg-neutral-950"
                      }`}
                    >
                      {gen}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-2.5 py-4 border-b border-neutral-900">
                <div className="flex justify-between text-[10px] uppercase tracking-wider font-semibold text-neutral-400">
                  <span>Max Price</span>
                  <span className="text-gold">₹{priceRange.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-gold bg-neutral-900 h-1 rounded"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-2.5 py-4 border-b border-neutral-900">
                <h3 className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400">Sizes</h3>
                <div className="flex flex-wrap gap-1.5">
                  {allSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-2 py-0.5 text-[10px] rounded border ${
                        selectedSize === sz ? "border-gold bg-gold text-black" : "border-neutral-800 text-neutral-400 bg-neutral-950"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 border-t border-neutral-900 pt-6">
              <button
                onClick={clearFilters}
                className="w-1/2 border border-neutral-800 text-white uppercase text-[10px] font-bold tracking-wider py-3 rounded-full hover:border-white transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-1/2 bg-gold hover:bg-gold-hover text-black uppercase text-[10px] font-bold tracking-wider py-3 rounded-full transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
      <MobileNav />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="font-serif text-2xl tracking-[0.2em] animate-pulse">OZ LUXURY...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
