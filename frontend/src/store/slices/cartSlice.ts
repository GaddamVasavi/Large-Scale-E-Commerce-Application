import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../types';
import { RootState } from '../store';

interface CartState {
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  discountAmount: number;
  total: number;
  couponCode: string | null;
  isLoading: boolean;
}

const initialState: CartState = {
  items: [],
  subtotal: 0,
  taxAmount: 0,
  shippingAmount: 0,
  discountAmount: 0,
  total: 0,
  couponCode: null,
  isLoading: false,
};

const calculateTotals = (state: CartState) => {
  state.subtotal = state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  // Example calculation
  state.taxAmount = state.subtotal * 0.1; 
  state.total = state.subtotal + state.taxAmount + state.shippingAmount - state.discountAmount;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
      calculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.couponCode = null;
      state.discountAmount = 0;
      calculateTotals(state);
    },
    setCoupon: (state, action: PayloadAction<{ code: string; discount: number }>) => {
      state.couponCode = action.payload.code;
      state.discountAmount = action.payload.discount;
      calculateTotals(state);
    },
    removeCoupon: (state) => {
      state.couponCode = null;
      state.discountAmount = 0;
      calculateTotals(state);
    },
    updateTotals: (state) => {
      calculateTotals(state);
    },
  },
});

export const { setCart, clearCart, setCoupon, removeCoupon, updateTotals } = cartSlice.actions;

export const selectCartItemCount = (state: RootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectCartTotal = (state: RootState) => state.cart.total;

export default cartSlice.reducer;
