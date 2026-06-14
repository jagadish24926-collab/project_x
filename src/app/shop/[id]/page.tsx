"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { getProductById, getProducts, getReviews, saveReview } from "@/lib/db";
import { Product, Review, ColorOption } from "@/lib/types";
import { useApp } from "@/context/AppContext";
import { Star, Clock, Heart, ShoppingBag, ArrowLeft, Share2, Check, ArrowRight, ShieldCheck, RefreshCw, Send } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { addToCart, toggleWishlist, isInWishlist } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  
  // Gallery and Selectors
  const [activeImage, setActiveImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  
  // Review Form
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  
  // UX Feedbacks
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const p = await getProductById(id);
      if (p) {
        setProduct(p);
        setActiveImage(p.images[0]);
        if (p.sizes.length > 0) setSelectedSize(p.sizes[0]);
        if (p.colors.length > 0) setSelectedColor(p.colors[0]);

        // Load reviews
        const r = await getReviews(p.id);
        setReviews(r);

        // Load related products (same category/store, excluding current)
        const allProducts = await getProducts();
        const related = allProducts
          .filter((item) => (item.category === p.category || item.storeId === p.storeId) && item.id !== p.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    };
    loadData();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
        <div className="font-serif text-2xl tracking-[0.25em] animate-pulse text-gold">OZ CONCIERGE</div>
        <p className="text-neutral-500 text-xs tracking-wider">Loading luxury apparel details...</p>
      </div>
    );
  }

  const discountAmount = product.price * (product.discountPercentage / 100);
  const finalPrice = product.flashSalePrice || (product.price - discountAmount);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleAddToCart = () => {
    if (!selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    triggerToast(`Added ${quantity}x ${product.name} (${selectedSize} / ${selectedColor.name}) to cart.`);
  };

  const handleBuyNow = () => {
    if (!selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    router.push("/cart");
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      triggerToast("Product link copied to clipboard!");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newRev: Review = {
      id: `rev-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: product.id,
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split("T")[0]
    };

    await saveReview(newRev);
    setReviews((prev) => [newRev, ...prev]);
    setReviewName("");
    setReviewComment("");
    setReviewSubmitted(true);
    triggerToast("Thank you! Your boutique review has been posted.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white pb-20 md:pb-0">
      <Header />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            className="fixed bottom-10 left-1/2 z-50 bg-white text-black text-xs font-semibold px-6 py-3.5 rounded-full flex items-center gap-2.5 shadow-2xl tracking-wider uppercase border border-gold"
          >
            <Check size={14} className="text-emerald-600 stroke-[3px]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breadcrumb / Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 w-full">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-neutral-500 hover:text-white transition-colors text-xs font-light uppercase tracking-wider"
        >
          <ArrowLeft size={14} />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Product Presentation Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-neutral-950 border border-neutral-900">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay Tags */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.discountPercentage > 0 && (
                  <span className="bg-black/90 backdrop-blur-md border border-gold/45 text-gold text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.discountPercentage}% OFF
                  </span>
                )}
                {product.newArrival && (
                  <span className="bg-white text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    New Arrival
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Carousel */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 aspect-[3/4] rounded-lg overflow-hidden border bg-neutral-950 flex-shrink-0 transition-colors ${
                    activeImage === img ? "border-gold" : "border-neutral-900 hover:border-neutral-700"
                  }`}
                >
                  <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Boutique & Purchase details */}
          <div className="space-y-8">
            {/* Store Information */}
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
              <div className="space-y-1">
                <Link href={`/stores/${product.storeId}`} className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold hover:underline flex items-center gap-1">
                  <span>{product.storeName}</span>
                  <ArrowRight size={10} />
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-0.5 text-neutral-300 text-xs">
                    <Star size={11} className="fill-gold stroke-gold" />
                    <span className="font-semibold text-white ml-0.5">{product.rating}</span>
                  </div>
                  <span className="text-neutral-600 text-xs">|</span>
                  <span className="text-neutral-500 text-xs font-light">{reviews.length} Customer Reviews</span>
                </div>
              </div>

              {/* Share Icon */}
              <button
                onClick={handleShare}
                className="p-2.5 rounded-full border border-neutral-900 hover:border-neutral-700 hover:text-gold transition-colors"
                title="Share link"
              >
                <Share2 size={15} />
              </button>
            </div>

            {/* Product Title & Pricing */}
            <div className="space-y-4">
              <h1 className="font-serif text-2xl md:text-3.5xl font-light tracking-wide text-white leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-white">₹{finalPrice.toLocaleString("en-IN")}</span>
                {product.discountPercentage > 0 && (
                  <span className="text-neutral-500 line-through text-sm">₹{product.price.toLocaleString("en-IN")}</span>
                )}
              </div>
              
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            {/* Same Day Delivery details */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-xl p-4 flex items-start gap-3.5">
              <Clock className="text-gold mt-0.5 flex-shrink-0" size={16} />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-white">Hyperlocal Concierge Hand-Delivery</p>
                <p className="text-[11px] text-neutral-500 font-light leading-relaxed">
                  Available in Hyderabad. Delivery estimate: <span className="text-white font-medium">{product.deliveryEstimate}</span>. Garments are hand-carried in custom garment bags.
                </p>
              </div>
            </div>

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                  <span>Select Size</span>
                  <span className="text-neutral-500 font-normal">Sizing Guide</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 text-xs tracking-wider border rounded transition-colors uppercase ${
                        selectedSize === sz
                          ? "border-gold bg-gold text-black font-semibold"
                          : "border-neutral-800 text-neutral-300 hover:border-neutral-600 bg-neutral-950"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Swatches */}
            {product.colors.length > 0 && (
              <div className="space-y-3.5">
                <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                  <span>Color: {selectedColor?.name}</span>
                </div>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center p-0.5 transition-all ${
                        selectedColor?.name === color.name ? "border-gold scale-105" : "border-neutral-900 hover:border-neutral-700"
                      }`}
                      title={color.name}
                    >
                      <span className="w-full h-full rounded-full" style={{ backgroundColor: color.hex }}></span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-3.5">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">Quantity</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-neutral-800 rounded-lg overflow-hidden bg-neutral-950">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-xs font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    +
                  </button>
                </div>

                <span className="text-[10px] text-neutral-500 font-light">
                  {product.stock > 0 ? (
                    <span className="text-emerald-500 font-medium">In stock ({product.stock} items left)</span>
                  ) : (
                    <span className="text-red-500 font-medium">Out of stock</span>
                  )}
                </span>
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-neutral-900">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-40 disabled:hover:bg-white cursor-pointer"
              >
                <ShoppingBag size={14} />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 border border-neutral-800 hover:border-white text-white text-xs font-bold uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
              >
                <span>Buy Now</span>
              </button>

              <button
                onClick={() => {
                  toggleWishlist(product);
                  triggerToast(isInWishlist(product.id) ? "Removed from Wishlist" : "Saved to Wishlist");
                }}
                className={`p-4 border rounded-full transition-colors flex items-center justify-center ${
                  isInWishlist(product.id)
                    ? "border-gold bg-gold/5 text-gold"
                    : "border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <Heart size={16} className={isInWishlist(product.id) ? "fill-gold" : ""} />
              </button>
            </div>

            {/* Guarantees list */}
            <div className="grid grid-cols-2 gap-4 text-[10px] text-neutral-500 font-light pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-gold" />
                <span>100% Handcrafted Luxury</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw size={14} className="text-gold" />
                <span>Easy Boutique Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product details description tabs */}
        <section className="mt-20 border-t border-neutral-900 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-light text-white uppercase tracking-wide">Material & Attributes</h3>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                Fabric Details: <strong className="text-neutral-300 font-normal">{product.material}</strong>.<br />
                Each fabric is hand-inspected for weight, threadcount, and weave alignment before stitching. Hand dry-clean recommended.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-light text-white uppercase tracking-wide">Hyperlocal Policy</h3>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                Returns are managed directly through our local courier network. Schedule a home pickup via customer dashboard. Exchanges are processed in-boutique or at home.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-light text-white uppercase tracking-wide">Authenticity Guarantee</h3>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                We contract directly with verified local boutiques in Hyderabad. Products are packed at source with holographic seals to verify non-tampering.
              </p>
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="mt-20 border-t border-neutral-900 pt-16">
          <h2 className="font-serif text-2xl font-light tracking-wide mb-10 text-white">Client Reviews</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Reviews display list */}
            <div className="lg:col-span-2 space-y-6">
              {reviews.length === 0 ? (
                <p className="text-neutral-500 text-xs italic font-light">No reviews posted for this design yet. Be the first to express your thoughts.</p>
              ) : (
                <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border border-neutral-900 bg-neutral-950 p-6 rounded-xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-semibold text-white">{rev.customerName}</p>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={10}
                                className={i < rev.rating ? "fill-gold stroke-gold" : "stroke-neutral-800"}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] text-neutral-600 font-light">{rev.date}</span>
                      </div>
                      <p className="text-xs text-neutral-400 font-light leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Review form */}
            <div className="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl h-fit">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-white mb-4">Express Your Feedback</h3>
              
              {reviewSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <Check size={24} className="text-gold mx-auto" />
                  <p className="text-xs text-neutral-400">Your review was posted successfully!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Your Name</label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Rohini Prasad"
                      className="w-full bg-black border border-neutral-800 rounded-lg text-xs py-2 px-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Rating</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star
                            size={16}
                            className={star <= reviewRating ? "fill-gold stroke-gold" : "stroke-neutral-800"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Review Comment</label>
                    <textarea
                      required
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Describe the fabric quality, fitting, and presentation..."
                      className="w-full bg-black border border-neutral-800 rounded-lg text-xs py-2.5 px-3 focus:outline-none focus:border-gold resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-hover text-black text-[10px] font-bold uppercase tracking-widest py-3 rounded-full flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send size={11} />
                    <span>Submit Review</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Related Collections Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 border-t border-neutral-900 pt-16">
            <h2 className="font-serif text-2xl font-light tracking-wide mb-10 text-white">Recommended For You</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => {
                const discAmt = p.price * (p.discountPercentage / 100);
                const finPrice = p.flashSalePrice || (p.price - discAmt);
                return (
                  <Link
                    key={p.id}
                    href={`/shop/${p.id}`}
                    className="group flex flex-col bg-neutral-950 border border-neutral-900 hover:border-gold/20 rounded-xl overflow-hidden transition-all duration-300"
                  >
                    <div className="aspect-[3/4] relative overflow-hidden bg-neutral-900">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-neutral-500 uppercase tracking-widest">{p.storeName}</span>
                        <h3 className="text-xs font-medium text-white truncate mt-1 group-hover:text-gold transition-colors">{p.name}</h3>
                        <p className="text-xs font-semibold text-white mt-1">₹{finPrice.toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
