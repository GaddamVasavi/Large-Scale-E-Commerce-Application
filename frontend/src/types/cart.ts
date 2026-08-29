import { Product } from './product';

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  variantId?: string;
  quantity: number;
  createdAt: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  discountAmount: number;
  total: number;
}

export interface AddToCartInput {
  productId: string;
  variantId?: string;
  quantity: number;
}
