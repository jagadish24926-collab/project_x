export interface Store {
  id: string;
  name: string;
  logo: string;
  coverBanner: string;
  about: string;
  rating: number;
  reviewCount: number;
  location: string; // e.g. "Jubilee Hills, Hyderabad"
  deliveryTimings: string; // e.g. "10:00 AM - 8:00 PM"
  contactInfo: {
    phone: string;
    whatsapp: string;
  };
  returnPolicy: string;
  approved: boolean;
  featured: boolean;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  storeId: string;
  storeName: string;
  name: string;
  description: string;
  price: number;
  discountPercentage: number;
  images: string[];
  video?: string;
  sizes: string[];
  colors: ColorOption[];
  material: string;
  deliveryEstimate: string;
  rating: number;
  reviewCount: number;
  stock: number;
  category: string; // "Men's Fashion", "Women's Fashion", "Kids Fashion", "Ethnic Wear", "Footwear", "Accessories"
  gender: "Men" | "Women" | "Kids" | "Unisex";
  trending: boolean;
  bestseller: boolean;
  newArrival: boolean;
  sponsored: boolean;
  flashSale: boolean;
  flashSalePrice?: number;
}

export interface Review {
  id: string;
  productId?: string;
  storeId?: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}

export type OrderStatus =
  | "Order Placed"
  | "Store Accepted"
  | "Preparing"
  | "Packed"
  | "Rider Assigned"
  | "Picked Up"
  | "Out For Delivery"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: "COD" | "Online";
  paymentStatus: "Pending" | "Paid" | "Failed";
  status: OrderStatus;
  orderNotes?: string;
  couponCode?: string;
  storeId: string;
  storeName: string;
  createdAt: string;
  deliveryOtp?: string;
}

export interface UserAddress {
  id: string;
  tag: string;
  area: string;
  line: string;
  postalCode: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: UserAddress[];
  role: "Customer" | "StoreOwner" | "DeliveryRider" | "Admin";
  associatedStoreId?: string;
}
