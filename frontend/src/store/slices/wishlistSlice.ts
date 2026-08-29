import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface WishlistState {
  items: any[];
  selectedItem: any | null;
  isLoading: boolean;
  error: string | null;
  filters: Record<string, any>;
  pagination: {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
  };
}

const initialState: WishlistState = {
  items: [],
  selectedItem: null,
  isLoading: false,
  error: null,
  filters: {},
  pagination: {
    page: 1,
    limit: 20,
    totalCount: 0,
    totalPages: 1,
  },
};

export const fetchWishlistItems = createAsyncThunk(
  'wishlist/fetchItems',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      // Simulated API request
      return {
        items: Array.from({ length: 10 }, (_, i) => ({
          id: `${i + 1}`,
          name: `Wishlist Item #${i + 1}`,
          createdAt: new Date().toISOString(),
        })),
        totalCount: 50,
        page: params.page || 1,
        limit: params.limit || 20,
      };
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch items');
    }
  }
);

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Record<string, any>>) => {
      state.filters = action.payload;
    },
    setSelectedItem: (state, action: PayloadAction<any>) => {
      state.selectedItem = action.payload;
    },
    clearErrors: (state) => {
      state.error = null;
    },
    resetState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlistItems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWishlistItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.pagination.totalCount = action.payload.totalCount;
        state.pagination.page = action.payload.page;
        state.pagination.totalPages = Math.ceil(action.payload.totalCount / action.payload.limit);
      })
      .addCase(fetchWishlistItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilters, setSelectedItem, clearErrors, resetState } = wishlistSlice.actions;
export default wishlistSlice.reducer;
