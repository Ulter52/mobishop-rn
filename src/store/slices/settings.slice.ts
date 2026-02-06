import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import SettingsService, { AppSettings } from '@src/services/settings.service';
import { RootState } from '..';

// STATE SHAPE
export interface SettingsState {
  settings: AppSettings | null; // persisted + in-memory settings
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  hydrated: boolean; // true after we've loaded cache at least once
}

const initialState: SettingsState = {
  settings: null,
  status: 'idle',
  error: null,
  hydrated: false,
};

// THUNK: fetch from network (uses ETag on the service side).
// Returns AppSettings when server returns 200, or null when 304 / no change.
export const fetchAppSettings = createAsyncThunk<AppSettings | null, void, { rejectValue: string }>(
  'settings/fetchAppSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await SettingsService.getAppSettings(); // { data: AppSettings | null, etag }
      // response.data === null means 304 / no change or cache-only situation
      return response.data ?? null;
    } catch (err: any) {
      return rejectWithValue(err?.message ?? 'Failed to fetch app settings');
    }
  }
);

// THUNK: initialize at app startup
// 1) attempt to hydrate from cached storage (via service if available)
// 2) fire background revalidation (fetchAppSettings) but don't block render on it
export const initializeSettings = createAsyncThunk<void, void, { rejectValue: string }>(
  'settings/initializeSettings',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // Service may expose a cached getter; use it if available.
      // getCachedSettings should return { data: AppSettings | null, etag: string | null }
      const cachedGetter = (SettingsService as any).getCachedSettings;
      if (typeof cachedGetter === 'function') {
        try {
          const cached = await (SettingsService as any).getCachedSettings();
          if (cached?.data) {
            // hydrate immediately via reducer action
            dispatch(hydrateSettings({ settings: cached.data }));
          }
        } catch (e) {
          // ignore cached read error, we'll still try network
          console.warn('Failed reading cached settings during initialize', e);
        }
      }

      // Always attempt background revalidation (updates store if new data returned)
      // We don't await here so initialization can finish quickly in UI, but we want the thunk to await so callers can know when background fetch finished.
      const resultAction = await dispatch(fetchAppSettings() as any);
      // If fetchAppSettings fulfilled with new payload, it will update the store automatically via extraReducers below.
      // Nothing to return.
      return;
    } catch (err: any) {
      return rejectWithValue(err?.message ?? 'Failed to initialize settings');
    }
  }
);

// SLICE
const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // hydrate immediately from cached payload (no network)
    hydrateSettings(state, action: PayloadAction<{ settings: AppSettings }>) {
      state.settings = action.payload.settings;
      state.hydrated = true;
      state.status = 'succeeded';
      state.error = null;
    },
    clearSettings(state) {
      state.settings = null;
      state.hydrated = false;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAppSettings.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAppSettings.fulfilled, (state, action: PayloadAction<AppSettings | null>) => {
        state.status = 'succeeded';
        state.error = null;
        state.hydrated = true;
        // Only update settings if server returned a payload (200 OK)
        if (action.payload) {
          state.settings = action.payload;
        }
        // if payload === null (304) keep existing settings intact
      })
      .addCase(fetchAppSettings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) ?? action.error?.message ?? 'Failed to fetch';
        state.hydrated = true; // even on error we attempted hydration/validation
      })
      // initializeSettings reducers (optional feedback)
      .addCase(initializeSettings.pending, state => {
        // don't override existing state; just mark loading if idle
        if (state.status === 'idle') state.status = 'loading';
      })
      .addCase(initializeSettings.fulfilled, state => {
        if (state.status !== 'succeeded') state.status = 'succeeded';
        state.hydrated = true;
      })
      .addCase(initializeSettings.rejected, (state, action) => {
        state.hydrated = true;
        state.status = 'failed';
        state.error = (action.payload as string) ?? action.error?.message ?? 'Initialization failed';
      });
  },
});

export const { hydrateSettings, clearSettings } = settingsSlice.actions;

// SELECTORS
export const selectSettings = (state: RootState) => state.settings.settings;
export const selectSettingsStatus = (state: RootState) => state.settings.status;
export const selectSettingsError = (state: RootState) => state.settings.error;
export const selectSettingsHydrated = (state: RootState) => state.settings.hydrated;

export default settingsSlice.reducer;
