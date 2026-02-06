import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import ProductService from '@src/services/products.service';
import { RootState } from '@src/store';

// 1. THE THUNK: Fetches suggestions using our new service method
export const fetchSearchSuggestions = createAsyncThunk(
  'search/fetchSuggestions',
  async (searchTerm: string, { rejectWithValue }) => {
    try {
      if (!searchTerm.trim()) {
        return []; // Don't fetch if the search term is empty
      }
      const response = await ProductService.getSearchSuggestions({ search_term: searchTerm });
      return response; // The service already handles errors and returns an array
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch suggestions');
    }
  }
);

// 2. THE STATE
interface SearchState {
  suggestions: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: SearchState = {
  suggestions: [],
  status: 'idle',
};

// 3. THE SLICE
const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    // A reducer to clear suggestions, e.g., when the user clears the search box
    clearSuggestions(state) {
      state.suggestions = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchSuggestions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSearchSuggestions.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.status = 'succeeded';
        state.suggestions = action.payload;
      })
      .addCase(fetchSearchSuggestions.rejected, (state) => {
        state.status = 'failed';
        state.suggestions = []; // Clear suggestions on failure
      });
  },
});

// 4. ACTIONS AND SELECTORS
export const { clearSuggestions } = searchSlice.actions;

export const selectSearchSuggestions = (state: RootState) => state.search.suggestions;
export const selectSearchStatus = (state: RootState) => state.search.status;

export default searchSlice.reducer;
