import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface VendorState {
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

const initialState: VendorState = {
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

export const fetchVendorItems = createAsyncThunk(
  'vendor/fetchItems',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      // Simulated API request
      return {
        items: Array.from({ length: 10 }, (_, i) => ({
          id: `${i + 1}`,
          name: `Vendor Item #${i + 1}`,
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

export const vendorSlice = createSlice({
  name: 'vendor',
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
      .addCase(fetchVendorItems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVendorItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.pagination.totalCount = action.payload.totalCount;
        state.pagination.page = action.payload.page;
        state.pagination.totalPages = Math.ceil(action.payload.totalCount / action.payload.limit);
      })
      .addCase(fetchVendorItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilters, setSelectedItem, clearErrors, resetState } = vendorSlice.actions;
export default vendorSlice.reducer;
