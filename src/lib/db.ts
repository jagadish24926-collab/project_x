import { createClient } from "@supabase/supabase-js";
import { Store, Product, Order, Review, UserProfile } from "./types";
import { mockStores, mockProducts, mockReviews, mockCurrentUser } from "./mockData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const IS_SERVER = typeof window === "undefined";

// Initialize localStorage with mock data if not already set
const initializeLocalStorage = () => {
  if (IS_SERVER) return;

  if (!localStorage.getItem("oz_stores")) {
    localStorage.setItem("oz_stores", JSON.stringify(mockStores));
  }
  if (!localStorage.getItem("oz_products")) {
    localStorage.setItem("oz_products", JSON.stringify(mockProducts));
  }
  if (!localStorage.getItem("oz_reviews")) {
    localStorage.setItem("oz_reviews", JSON.stringify(mockReviews));
  }
  if (!localStorage.getItem("oz_orders")) {
    localStorage.setItem("oz_orders", JSON.stringify([]));
  }
  if (!localStorage.getItem("oz_user")) {
    localStorage.setItem("oz_user", JSON.stringify(mockCurrentUser));
  }
};

// Data retrieval methods
export const getStores = async (): Promise<Store[]> => {
  if (supabase) {
    const { data, error } = await supabase.from("stores").select("*");
    if (!error && data) return data as Store[];
  }
  
  if (IS_SERVER) return mockStores;
  initializeLocalStorage();
  return JSON.parse(localStorage.getItem("oz_stores") || "[]");
};

export const getStoreById = async (id: string): Promise<Store | undefined> => {
  const stores = await getStores();
  return stores.find((s) => s.id === id);
};

export const saveStore = async (store: Store): Promise<void> => {
  if (supabase) {
    await supabase.from("stores").upsert(store);
    return;
  }
  
  if (IS_SERVER) return;
  initializeLocalStorage();
  const stores = await getStores();
  const idx = stores.findIndex((s) => s.id === store.id);
  if (idx > -1) {
    stores[idx] = store;
  } else {
    stores.push(store);
  }
  localStorage.setItem("oz_stores", JSON.stringify(stores));
};

export const getProducts = async (): Promise<Product[]> => {
  if (supabase) {
    const { data, error } = await supabase.from("products").select("*");
    if (!error && data) return data as Product[];
  }
  
  if (IS_SERVER) return mockProducts;
  initializeLocalStorage();
  return JSON.parse(localStorage.getItem("oz_products") || "[]");
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  const products = await getProducts();
  return products.find((p) => p.id === id);
};

export const saveProduct = async (product: Product): Promise<void> => {
  if (supabase) {
    await supabase.from("products").upsert(product);
    return;
  }
  
  if (IS_SERVER) return;
  initializeLocalStorage();
  const products = await getProducts();
  const idx = products.findIndex((p) => p.id === product.id);
  if (idx > -1) {
    products[idx] = product;
  } else {
    products.push(product);
  }
  localStorage.setItem("oz_products", JSON.stringify(products));
};

export const deleteProduct = async (id: string): Promise<void> => {
  if (supabase) {
    await supabase.from("products").delete().eq("id", id);
    return;
  }
  
  if (IS_SERVER) return;
  initializeLocalStorage();
  let products = await getProducts();
  products = products.filter((p) => p.id !== id);
  localStorage.setItem("oz_products", JSON.stringify(products));
};

export const getReviews = async (productId?: string): Promise<Review[]> => {
  if (supabase) {
    let query = supabase.from("reviews").select("*");
    if (productId) query = query.eq("productId", productId);
    const { data, error } = await query;
    if (!error && data) return data as Review[];
  }
  
  if (IS_SERVER) return mockReviews;
  initializeLocalStorage();
  const allReviews: Review[] = JSON.parse(localStorage.getItem("oz_reviews") || "[]");
  if (productId) {
    return allReviews.filter((r) => r.productId === productId);
  }
  return allReviews;
};

export const saveReview = async (review: Review): Promise<void> => {
  if (supabase) {
    await supabase.from("reviews").upsert(review);
    return;
  }
  
  if (IS_SERVER) return;
  initializeLocalStorage();
  const reviews = await getReviews();
  reviews.push(review);
  localStorage.setItem("oz_reviews", JSON.stringify(reviews));
};

export const getOrders = async (): Promise<Order[]> => {
  if (supabase) {
    const { data, error } = await supabase.from("orders").select("*");
    if (!error && data) return data as Order[];
  }
  
  if (IS_SERVER) return [];
  initializeLocalStorage();
  return JSON.parse(localStorage.getItem("oz_orders") || "[]");
};

export const saveOrder = async (order: Order): Promise<void> => {
  if (supabase) {
    await supabase.from("orders").upsert(order);
    return;
  }
  
  if (IS_SERVER) return;
  initializeLocalStorage();
  const orders = await getOrders();
  const idx = orders.findIndex((o) => o.id === order.id);
  if (idx > -1) {
    orders[idx] = order;
  } else {
    orders.push(order);
  }
  localStorage.setItem("oz_orders", JSON.stringify(orders));
  
  // Also adjust stock of items
  const products = await getProducts();
  for (const item of order.items) {
    const pIdx = products.findIndex((p) => p.id === item.product.id);
    if (pIdx > -1) {
      products[pIdx].stock = Math.max(0, products[pIdx].stock - item.quantity);
    }
  }
  localStorage.setItem("oz_products", JSON.stringify(products));
};

export const getCurrentUser = async (): Promise<UserProfile> => {
  if (IS_SERVER) return mockCurrentUser;
  initializeLocalStorage();
  return JSON.parse(localStorage.getItem("oz_user") || JSON.stringify(mockCurrentUser));
};

export const saveCurrentUser = async (user: UserProfile): Promise<void> => {
  if (IS_SERVER) return;
  localStorage.setItem("oz_user", JSON.stringify(user));
};
