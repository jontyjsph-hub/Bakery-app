export interface Product {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  images?: string[];
  isBestseller?: boolean;
  isSeasonal?: boolean;
  isAvailable?: boolean;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerImage: string;
  rating: number;
  review: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryType: 'delivery' | 'pickup';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentStatus: string;
  orderStatus: string;
  notes: string;
}

export interface CustomOrder {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  productType: string;
  size: string;
  flavor: string;
  designDescription: string;
  message: string;
  deliveryDate: string;
}
