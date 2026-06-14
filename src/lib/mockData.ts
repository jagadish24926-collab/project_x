import { Store, Product, Review, UserProfile } from "./types";

export const mockStores: Store[] = [
  {
    id: "store-zari",
    name: "Zari Couture",
    logo: "https://images.unsplash.com/photo-1541103865618-a0c50117b107?w=120&auto=format&fit=crop&q=80",
    coverBanner: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&auto=format&fit=crop&q=80",
    about: "Zari Couture brings you the finest handcrafted bridal wear, premium Banarasi silk lehengas, and designer ethnic wear. Combining age-old Hyderabadi craftsmanship with contemporary aesthetics, each piece is designed for elegance.",
    rating: 4.9,
    reviewCount: 124,
    location: "Road No. 36, Jubilee Hills, Hyderabad",
    deliveryTimings: "Same-Day Delivery (within 3-4 hours)",
    contactInfo: {
      phone: "+91 98765 43210",
      whatsapp: "+91 98765 43210"
    },
    returnPolicy: "Easy 7-day returns for unworn pieces with tags intact.",
    approved: true,
    featured: true
  },
  {
    id: "store-aura",
    name: "Aura Atelier",
    logo: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=120&auto=format&fit=crop&q=80",
    coverBanner: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80",
    about: "Aura Atelier is a modern luxury clothing boutique featuring sleek evening wear, custom tailored gowns, and minimalist resort wear. We prioritize clean lines, premium fabrics like mulberry silk, and a sophisticated aesthetic.",
    rating: 4.8,
    reviewCount: 96,
    location: "Road No. 10, Banjara Hills, Hyderabad",
    deliveryTimings: "Same-Day Delivery (within 4 hours)",
    contactInfo: {
      phone: "+91 99887 76655",
      whatsapp: "+91 99887 76655"
    },
    returnPolicy: "No-questions-asked 7-day returns or adjustments.",
    approved: true,
    featured: true
  },
  {
    id: "store-dapper",
    name: "The Dapper Club",
    logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=120&auto=format&fit=crop&q=80",
    coverBanner: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80",
    about: "The Dapper Club offers bespoke tailoring and premium menswear. From Italian wool suits and Egyptian cotton shirts to handcrafted leather accessories, we redefine luxury for the modern gentleman of Hyderabad.",
    rating: 4.7,
    reviewCount: 82,
    location: "Financial District, Gachibowli, Hyderabad",
    deliveryTimings: "Same-Day Delivery (within 3-5 hours)",
    contactInfo: {
      phone: "+91 91234 56789",
      whatsapp: "+91 91234 56789"
    },
    returnPolicy: "Fits guaranteed. Custom tailoring returns include complementary alteration sessions.",
    approved: true,
    featured: true
  },
  {
    id: "store-sole",
    name: "Sole Luxe",
    logo: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=120&auto=format&fit=crop&q=80",
    coverBanner: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&auto=format&fit=crop&q=80",
    about: "Handcrafted luxury footwear. From bespoke leather oxfords to premium velvet mules and embellished designer heels, Sole Luxe products are made using the finest calfskin and Italian soles.",
    rating: 4.9,
    reviewCount: 45,
    location: "Road No. 12, Banjara Hills, Hyderabad",
    deliveryTimings: "Same-Day Delivery (within 4 hours)",
    contactInfo: {
      phone: "+91 98888 77777",
      whatsapp: "+91 98888 77777"
    },
    returnPolicy: "Exchange within 7 days for size mismatches, unworn only.",
    approved: true,
    featured: false
  },
  {
    id: "store-thread",
    name: "Thread & Weave",
    logo: "https://images.unsplash.com/photo-1528255671579-01b9e182ed1d?w=120&auto=format&fit=crop&q=80",
    coverBanner: "https://images.unsplash.com/photo-1544441893-675973e31985?w=1200&auto=format&fit=crop&q=80",
    about: "Thread & Weave is committed to sustainable luxury. We design breathable linen coordinates, khadi dresses, and organic cotton lounge sets for slow and premium lifestyle living.",
    rating: 4.6,
    reviewCount: 57,
    location: "Karkhana, Secunderabad, Hyderabad",
    deliveryTimings: "Same-Day Delivery (within 5 hours)",
    contactInfo: {
      phone: "+91 95555 44444",
      whatsapp: "+91 95555 44444"
    },
    returnPolicy: "7-day returns or credit voucher.",
    approved: true,
    featured: false
  }
];

export const mockProducts: Product[] = [
  {
    id: "prod-lehenga-1",
    storeId: "store-zari",
    storeName: "Zari Couture",
    name: "Royal Crimson Silk Bridal Lehenga",
    description: "Exquisite hand-embroidered lehenga in pure raw silk. Detailed with zardozi, dabka, and sequin work. Paired with a matching silk blouse and a sheer tissue dupatta. Made for absolute royalty, taking inspiration from the historical royal courts of the Deccan.",
    price: 68000,
    discountPercentage: 10,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crimson Red", hex: "#990000" },
      { name: "Maroon", hex: "#550000" }
    ],
    material: "100% Pure Raw Silk, Sheer Net Dupatta",
    deliveryEstimate: "Same-day delivery (within 3 hours)",
    rating: 4.95,
    reviewCount: 38,
    stock: 5,
    category: "Ethnic Wear",
    gender: "Women",
    trending: true,
    bestseller: true,
    newArrival: false,
    sponsored: false,
    flashSale: false
  },
  {
    id: "prod-sherwani-1",
    storeId: "store-zari",
    storeName: "Zari Couture",
    name: "Imperial Ivory Sherwani Set",
    description: "An elegant ivory sherwani crafted in premium banarasi silk, embellished with delicate resham thread-work. Comes complete with a hand-spun raw silk churidar pyjama, a custom matching stoll, and safe gold-accented buttons.",
    price: 45000,
    discountPercentage: 15,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Ivory White", hex: "#FFFFF0" },
      { name: "Off-White", hex: "#FAF9F6" }
    ],
    material: "Banarasi Silk & Pure Linen lining",
    deliveryEstimate: "Same-day delivery (within 3 hours)",
    rating: 4.88,
    reviewCount: 22,
    stock: 8,
    category: "Ethnic Wear",
    gender: "Men",
    trending: true,
    bestseller: false,
    newArrival: true,
    sponsored: true,
    flashSale: false
  },
  {
    id: "prod-dress-1",
    storeId: "store-aura",
    storeName: "Aura Atelier",
    name: "Midnight Silk Slip Gown",
    description: "Sophisticated bias-cut gown crafted in heavy 22 momme mulberry silk. Flows beautifully down the body with a cowl neckline and adjustable cross-back spaghetti straps. The perfect statement for luxury galas and high-profile cocktail dinners.",
    price: 18500,
    discountPercentage: 5,
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#000000" },
      { name: "Emerald Green", hex: "#043927" },
      { name: "Champagne Gold", hex: "#F0E6D2" }
    ],
    material: "100% Pure Mulberry Silk",
    deliveryEstimate: "Same-day delivery (within 4 hours)",
    rating: 4.85,
    reviewCount: 41,
    stock: 12,
    category: "Women's Fashion",
    gender: "Women",
    trending: true,
    bestseller: true,
    newArrival: false,
    sponsored: false,
    flashSale: false
  },
  {
    id: "prod-shirt-1",
    storeId: "store-dapper",
    storeName: "The Dapper Club",
    name: "Italian Cotton Tailored Oxford Shirt",
    description: "Tailored to perfection from premium double-ply Italian cotton. Featuring a cutaway collar, mother-of-pearl buttons, and structured cuffs. The fabric is treated with a luxurious soft finish, offering ultimate comfort and breathability.",
    price: 4900,
    discountPercentage: 0,
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1620012253295-c05518e99309?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Classic White", hex: "#FFFFFF" },
      { name: "Sky Blue", hex: "#87CEEB" },
      { name: "Slate Grey", hex: "#708090" }
    ],
    material: "100% Italian Double-Ply Cotton",
    deliveryEstimate: "Same-day delivery (within 2-3 hours)",
    rating: 4.78,
    reviewCount: 54,
    stock: 25,
    category: "Men's Fashion",
    gender: "Men",
    trending: false,
    bestseller: true,
    newArrival: false,
    sponsored: false,
    flashSale: false
  },
  {
    id: "prod-blazer-1",
    storeId: "store-dapper",
    storeName: "The Dapper Club",
    name: "Bespoke Navy Wool Blazer",
    description: "Classic double-breasted navy blazer hand-constructed from Super 120s Australian merino wool. Fully lined with breathable silk cupro, featuring custom brass buttons, pick stitching, and dual back vents. Sophistication that fits like a glove.",
    price: 24500,
    discountPercentage: 20,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["38", "40", "42", "44"],
    colors: [
      { name: "Midnight Navy", hex: "#000080" },
      { name: "Charcoal Black", hex: "#1C1C1C" }
    ],
    material: "100% Super 120s Merino Wool",
    deliveryEstimate: "Same-day delivery (within 3 hours)",
    rating: 4.9,
    reviewCount: 19,
    stock: 4,
    category: "Men's Fashion",
    gender: "Men",
    trending: true,
    bestseller: false,
    newArrival: true,
    sponsored: true,
    flashSale: true,
    flashSalePrice: 19600
  },
  {
    id: "prod-dress-2",
    storeId: "store-aura",
    storeName: "Aura Atelier",
    name: "Aura Crepe Midi Dress",
    description: "An elegant high-neck midi dress featuring custom draping across the bodice and an open-back detail. Fabricated in premium heavy crepe, it holds structure while hugging the silhouette perfectly.",
    price: 9500,
    discountPercentage: 15,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Alabaster White", hex: "#F2F0EB" },
      { name: "Terracotta", hex: "#E2725B" }
    ],
    material: "Premium Rayon-Crepe Blend",
    deliveryEstimate: "Same-day delivery (within 4 hours)",
    rating: 4.65,
    reviewCount: 14,
    stock: 9,
    category: "Women's Fashion",
    gender: "Women",
    trending: false,
    bestseller: false,
    newArrival: true,
    sponsored: false,
    flashSale: false
  },
  {
    id: "prod-loafer-1",
    storeId: "store-sole",
    storeName: "Sole Luxe",
    name: "Handcrafted Calfskin Penny Loafers",
    description: "Stunning hand-burnished Italian calfskin leather penny loafers. Made with traditional Blake-stitch construction for flexibility and comfort. Complete with a soft leather lining, memory foam insoles, and robust Stacked leather heels.",
    price: 8900,
    discountPercentage: 10,
    images: [
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Cognac Brown", hex: "#8B4513" },
      { name: "Jet Black", hex: "#000000" }
    ],
    material: "Full-Grain Italian Calfskin Leather",
    deliveryEstimate: "Same-day delivery (within 3 hours)",
    rating: 4.88,
    reviewCount: 31,
    stock: 15,
    category: "Footwear",
    gender: "Men",
    trending: true,
    bestseller: true,
    newArrival: false,
    sponsored: false,
    flashSale: false
  },
  {
    id: "prod-heel-1",
    storeId: "store-sole",
    storeName: "Sole Luxe",
    name: "Aurelia Crystal Stiletto Pumps",
    description: "Glamorous pointed-toe stiletto heels finished in premium suede. Features an adjustable wrap-around ankle strap and a signature crystal-embellished flower accent at the toe. The 90mm heels are engineered for maximum comfort.",
    price: 12500,
    discountPercentage: 5,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596702994290-94f4a30e84b8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["5", "6", "7", "8", "9"],
    colors: [
      { name: "Suede Nude", hex: "#E3C2B0" },
      { name: "Suede Black", hex: "#1A1A1A" }
    ],
    material: "Premium Suede Upper, Leather Sole",
    deliveryEstimate: "Same-day delivery (within 4 hours)",
    rating: 4.92,
    reviewCount: 18,
    stock: 6,
    category: "Footwear",
    gender: "Women",
    trending: false,
    bestseller: false,
    newArrival: true,
    sponsored: true,
    flashSale: false
  },
  {
    id: "prod-linen-set-1",
    storeId: "store-thread",
    storeName: "Thread & Weave",
    name: "Organic Linen Lounge Set",
    description: "Breathable, lightweight coordinate set featuring a relaxed-fit button-down top and matching elasticized draw-string trousers. Pre-washed for premium softness, crafted entirely from certified organic flax linen.",
    price: 5200,
    discountPercentage: 10,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80", // using relevant fashion
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal Beige", hex: "#E1D9D1" },
      { name: "Sage Green", hex: "#9CAF88" },
      { name: "Navy Blue", hex: "#1A2E40" }
    ],
    material: "100% Certified Organic Belgian Flax Linen",
    deliveryEstimate: "Same-day delivery (within 4-5 hours)",
    rating: 4.58,
    reviewCount: 29,
    stock: 30,
    category: "Accessories",
    gender: "Unisex",
    trending: false,
    bestseller: false,
    newArrival: false,
    sponsored: false,
    flashSale: true,
    flashSalePrice: 4680
  }
];

export const mockReviews: Review[] = [
  {
    id: "rev-1",
    productId: "prod-lehenga-1",
    customerName: "Ananya Rao",
    rating: 5,
    comment: "This lehenga is absolutely gorgeous! The zardozi work is detailed and incredibly high quality. I wore it for my sangeet and received endless compliments. Zari Couture delivered it within 3 hours as promised, tailored beautifully.",
    date: "2026-05-15"
  },
  {
    id: "rev-2",
    productId: "prod-shirt-1",
    customerName: "Vikram Reddy",
    rating: 5,
    comment: "Perfect fit and the cotton quality is exceptional. Feels very premium, matching the level of high-end Italian brands. Delivery from Gachibowli to Jubilee Hills was under 2 hours. Highly recommended!",
    date: "2026-06-02"
  },
  {
    id: "rev-3",
    productId: "prod-dress-1",
    customerName: "Pooja Sen",
    rating: 4,
    comment: "Stunning silk gown, hugs the silhouette beautifully. The champagne gold color is gorgeous. Deducted one star because the sizing is slightly snug around the hips, but the exchange process was super simple.",
    date: "2026-05-28"
  }
];
export const categoriesList = [
  { name: "Women's Fashion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80" },
  { name: "Men's Fashion", image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400&q=80" },
  { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80" },
  { name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80" },
  { name: "Kids Fashion", image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&q=80" }
];
export const HYDERABAD_AREAS = [
  "Jubilee Hills",
  "Banjara Hills",
  "Gachibowli",
  "Kondapur",
  "Madhapur",
  "Begumpet",
  "Secunderabad",
  "Himayatnagar",
  "Somajiguda",
  "Kukatpally"
];
// UserProfile interface is imported from types.ts

export const mockCurrentUser: UserProfile = {
  id: "user-1",
  name: "Jagadish Pandu",
  email: "pandu.j@example.com",
  phone: "+91 99000 88000",
  role: "Admin", // Admin by default for testing convenience to let user test both customer and admin
  addresses: [
    {
      id: "addr-1",
      tag: "Home",
      area: "Jubilee Hills",
      line: "Plot 42, Road No 10, Near KBR Park",
      postalCode: "500033"
    },
    {
      id: "addr-2",
      tag: "Office",
      area: "Madhapur",
      line: "T-Hub Phase 2, Knowledge City",
      postalCode: "500081"
    }
  ]
};
