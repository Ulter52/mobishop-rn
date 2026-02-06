import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import ProductService from '@src/services/products.service';

// 1. UPDATE THUNK TO ACCEPT A 'page' PARAMETER
export const fetchProductsByFilter = createAsyncThunk(
  'productList/fetchByFilter',
  async (params: { search_term?: string; filters?: Record<string, string[]>; page: number; sort_by?: string; sort_order?: 'asc' | 'desc' }, { rejectWithValue }) => {
    try {
      // The service will now handle the 'start' calculation. We just pass the page.
      const response = await ProductService.searchProducts(params);

      if (response && response.data) {
        // Pass the requested page number through to the reducer for state management
        return { ...response.data, page: params.page };
      }
      return rejectWithValue('Invalid response from server');
    } catch (error: any) {
      return rejectWithValue(error.message || 'An unknown error occurred');
    }
  }
);

// 2. UPDATE THE STATE DEFINITION
interface ProductListState {
  products: any[];
  totalProducts: number;
  page: number; // <-- ADD PAGE
  availableFilters: Record<string, any[]>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed' | 'fetching-more'; // <-- ADD 'fetching-more' STATUS
  error: string | null;
  searchTerm: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const initialState: ProductListState = {
  products: [],
  totalProducts: 0,
  page: 0, // <-- INITIALIZE PAGE
  availableFilters: {},
  status: 'idle',
  error: null,
  searchTerm: '',
  sortBy: 'relevance',
  sortOrder: 'desc',
};

// 3. UPDATE THE SLICE AND REDUCERS
const productListSlice = createSlice({
  name: 'productList',
  initialState,
  reducers: {
    // --- ADD A NEW ACTION TO CLEAR EVERYTHING FOR A NEW SEARCH ---
    clearProductsAndResetPage(state) {
        state.products = [];
        state.totalProducts = 0;
        state.page = 0;
        state.status = 'idle';
    },
    setSearchTerm(state, action: PayloadAction<string>) {
        state.searchTerm = action.payload;
    },
    clearSearchTerm(state) {
      state.searchTerm = '';
    },
    setSortOrder(state, action: PayloadAction<{ sortBy: string; sortOrder: 'asc' | 'desc' }>) {
        state.sortBy = action.payload.sortBy;
        state.sortOrder = action.payload.sortOrder;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsByFilter.pending, (state, action) => {
        // Distinguish between an initial load and fetching more items
        if (action.meta.arg.page === 0) {
          state.status = 'loading';
        } else {
          state.status = 'fetching-more';
        }
        state.error = null;
      })
      .addCase(fetchProductsByFilter.fulfilled, (state, action: PayloadAction<any>) => {
              state.status = 'succeeded';
              state.totalProducts = action.payload.total || 0;
              state.searchTerm = action.meta.arg.search_term || state.searchTerm;

              // --- CORE PAGINATION LOGIC ---
              if (action.payload.page === 0) {
                // If it's the first page, REPLACE the products
                state.products = action.payload.products || [];
              } else {
                // If it's a subsequent page, APPEND the new products
                state.products = [...state.products, ...(action.payload.products || [])];
              }
              state.page = action.payload.page; // Update the current page

              // Filter transformation logic remains the same (only update on first page)
              if (action.payload.page === 0) {
                const originalFilters = action.payload.filters || {};
                const transformedFilters: Record<string, any[]> = {};
                for (const key in originalFilters) {
                  if (key !== 'Specifications') {
                    transformedFilters[key] = originalFilters[key];
                  }
                }
                if (originalFilters.Specifications) {
                  originalFilters.Specifications.forEach((spec: { label: string; count: number }) => {
                    const parts = spec.label.split('_');
                    if (parts.length < 2) return;
                    const categoryName = parts[0];
                    const value = parts.slice(1).join('_');
                    if (!transformedFilters[categoryName]) {
                      transformedFilters[categoryName] = [];
                    }
                    transformedFilters[categoryName].push({
                      original_label: spec.label,
                      display_value: value,
                      count: spec.count,
                    });
                  });
                }
                state.availableFilters = transformedFilters;
              }
            })
      .addCase(fetchProductsByFilter.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const { clearProductsAndResetPage, setSearchTerm, clearSearchTerm, setSortOrder } = productListSlice.actions;

// 4. ADD NEW SELECTORS
export const selectProductList = (state: RootState) => state.productList.products;
export const selectProductListStatus = (state: RootState) => state.productList.status;
export const selectAvailableProductFilters = (state: RootState) => state.productList.availableFilters;
export const selectTotalProductsFound = (state: RootState) => state.productList.totalProducts;
export const selectSearchTerm = (state: RootState) => state.productList.searchTerm;
export const selectSortBy = (state: RootState) => state.productList.sortBy;
export const selectSortOrder = (state: RootState) => state.productList.sortOrder;
export const selectProductListPage = (state: RootState) => state.productList.page; // <-- New selector for current page

export default productListSlice.reducer;
