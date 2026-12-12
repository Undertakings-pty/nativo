export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  sortOrder: number;
}

export interface Product {
  id: number;
  slug: string;
  sku: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  sizeLabel: string;
  visual: string;
  highlights: string[];
  ingredients: string;
  howToUse: string;
  stock: number;
  featured: boolean;
  categoryId: number;
  category: Category;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface OrderRequest {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  items: { productId: number; quantity: number }[];
}

export interface Order {
  code: string;
  customerName: string;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
  items: { productId: number; productName: string; unitPrice: number; quantity: number }[];
}

/** Keep in sync with backend/src/orders/pricing.ts */
export const FREE_SHIPPING_FROM = 999;
export const SHIPPING_FLAT_RATE = 99;
