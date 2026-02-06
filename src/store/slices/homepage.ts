import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import HomepageService from '@src/services/homepage.service'; // Import the service
import { Block } from '../../types';

// Define the shape of the data returned by the service
interface HomepageData {
  blocks: Block[];
  title: string;
  page: string;
}

// 1. Create the Async Thunk
// This defines the async action that will call our service.
export const fetchHomepageData = createAsyncThunk<HomepageData>(
  'homepage/fetchData', // Action type prefix: 'homepage/fetchData/pending', 'homepage/fetchData/fulfilled', etc.
  async (_, { rejectWithValue }) => {
    try {
      const response = await HomepageService.getHomepage();
      if (!response) {
        // Handle cases where the service returns null
        return rejectWithValue('Invalid homepage data format from service');
      }
      return response; // This will become the `action.payload` in the 'fulfilled' case
    } catch (error: any) {
      // Use rejectWithValue to pass a specific error message payload
      return rejectWithValue(error.message || 'Failed to fetch homepage data');
    }
  }
);

// --- Define the slice state ---
interface HomepageState {
  blocks: Block[];
  isLoading: boolean;
  error: string | null;
}

const initialState: HomepageState = {
  blocks: [],
  isLoading: false,
  error: null,
};

// --- Create the slice ---
const homepageSlice = createSlice({
  name: 'homepage',
  initialState,
  reducers: {
    // add other reducers here if needed, e.g., to clear the blocks
  },
  // 2. Handle the thunk's lifecycle states using `extraReducers`
  extraReducers: builder => {
    builder
      .addCase(fetchHomepageData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchHomepageData.fulfilled, (state, action: PayloadAction<HomepageData>) => {
        state.isLoading = false;
        state.blocks = action.payload.blocks; // Set blocks from the thunk's payload
      })
      .addCase(fetchHomepageData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'An unknown error occurred.';
      });
  },
});

export default homepageSlice.reducer;
