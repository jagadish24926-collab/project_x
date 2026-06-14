"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Order, UserProfile, ColorOption, OrderStatus } from "@/lib/types";
import { getCurrentUser, saveOrder, getOrders, getProducts, saveCurrentUser } from "@/lib/db";

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  currentUser: UserProfile | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, size: string, color: ColorOption, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: ColorOption) => void;
  updateCartQuantity: (productId: string, size: string, color: ColorOption, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (
    addressId: string,
    paymentMethod: "COD" | "Online",
    couponCode?: string,
    orderNotes?: string
  ) => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  switchUserRole: (role: "Customer" | "Admin") => void;
  refreshOrders: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Load initial data on client mount
  useEffect(() => {
    const initData = async () => {
      const user = await getCurrentUser();
      setCurrentUser(user);

      const loadedOrders = await getOrders();
      setOrders(loadedOrders);

      const savedCart = localStorage.getItem("oz_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("oz_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    };
    initData();
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("oz_cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Sync wishlist to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("oz_wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist]);

  const addToCart = (product: Product, size: string, color: ColorOption, quantity = 1) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIdx > -1) {
        const newCart = [...prevCart];
        newCart[existingIdx].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: ColorOption) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.name === color.name
          )
      )
    );
  };

  const updateCartQuantity = (productId: string, size: string, color: ColorOption, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor.name === color.name
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const refreshOrders = async () => {
    const loadedOrders = await getOrders();
    setOrders(loadedOrders);
  };

  const placeOrder = async (
    addressId: string,
    paymentMethod: "COD" | "Online",
    couponCode?: string,
    orderNotes?: string
  ): Promise<Order | null> => {
    if (!currentUser || cart.length === 0) return null;

    const address = currentUser.addresses.find((a) => a.id === addressId);
    if (!address) return null;

    const shippingAddress = `${address.line}, ${address.area}, Hyderabad - ${address.postalCode}`;
    
    // Group cart items by store if they belong to different stores
    // For hyperlocal, we'll place an order that aggregates the totals, but we record the primary store details
    const primaryStoreId = cart[0].product.storeId;
    const primaryStoreName = cart[0].product.storeName;

    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.flashSale && item.product.flashSalePrice 
        ? item.product.flashSalePrice 
        : item.product.price * (1 - item.product.discountPercentage / 100);
      return acc + price * item.quantity;
    }, 0);

    const deliveryFee = 150; // standard same day flat fee for Hyderabad
    let discount = 0;
    
    if (couponCode === "WELCOMEGOLD") {
      discount = Math.min(subtotal * 0.1, 1500); // 10% off up to ₹1500
    } else if (couponCode === "SAME-DAY") {
      discount = 150; // free delivery
    }

    const total = subtotal + deliveryFee - discount;
    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // 4 digit Rider delivery OTP

    const newOrder: Order = {
      id: `order-${Math.floor(100000 + Math.random() * 900000)}`,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      shippingAddress,
      items: [...cart],
      subtotal,
      deliveryFee,
      discount,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === "Online" ? "Paid" : "Pending",
      status: "Order Placed",
      orderNotes,
      couponCode,
      storeId: primaryStoreId,
      storeName: primaryStoreName,
      createdAt: new Date().toISOString(),
      deliveryOtp: otp
    };

    await saveOrder(newOrder);
    await refreshOrders();
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const loadedOrders = await getOrders();
    const orderIdx = loadedOrders.findIndex((o) => o.id === orderId);
    if (orderIdx > -1) {
      loadedOrders[orderIdx].status = status;
      if (status === "Delivered") {
        loadedOrders[orderIdx].paymentStatus = "Paid";
      }
      // Write back to DB
      const { saveOrder: dbSaveOrder } = await import("@/lib/db");
      await dbSaveOrder(loadedOrders[orderIdx]);
      setOrders(loadedOrders);
    }
  };

  const switchUserRole = async (role: "Customer" | "Admin") => {
    if (!currentUser) return;
    const updated = { ...currentUser, role };
    setCurrentUser(updated);
    await saveCurrentUser(updated);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        currentUser,
        searchQuery,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        placeOrder,
        updateOrderStatus,
        switchUserRole,
        refreshOrders
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
