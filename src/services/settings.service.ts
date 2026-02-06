import service from '@services/index';
import Config from 'react-native-config';
import EncryptedStorage from 'react-native-encrypted-storage';

// Keys for EncryptedStorage
const ETAG_STORAGE_KEY = '@appSettingsETag';
const SETTINGS_STORAGE_KEY = '@appSettingsCache';

export interface AppSettings {
  headerBackground?: {
    type: 'solid' | 'gradient' | 'image';
    color?: string;
    colors?: string[];
    source?: { uri: string };
  };
  color?: {
    primary_color?: string | null;
    secondary_color?: string | null;
  };
  splash?: {
    splash_image?: string | null;
    welcome_message?: string | null;
  };
  app_info?: {
    app_name?: string;
    app_logo?: string;
    app_version?: string;
    last_modified?: string;
  };
  support?: {
    support_email?: string | null;
    support_phone?: string | null;
    support_whatsapp?: string | null;
  };
  links?: {
    faq_url?: string | null;
    privacy_url?: string | null;
    terms_url?: string | null;
  };
}

const SettingsService = {
  /**
   * Fetches app settings from backend and persists both ETag and full settings JSON.
   * On 304 it returns cached settings from EncryptedStorage.
   */
  getAppSettings: async (): Promise<{ data: AppSettings | null; etag: string | null }> => {
    try {
      const storedETag = await EncryptedStorage.getItem(ETAG_STORAGE_KEY);

      const headers: { [key: string]: string } = {};
      if (storedETag) {
        headers['If-None-Match'] = storedETag;
      }

      const endpointPath = Config.GET_APP_SETTINGS!;
      const fullUrl = `${service.defaults.baseURL}${endpointPath}`;
      console.log('Fetching App Settings:', fullUrl);

      // accept 200 and 304 as non-errors so we can handle both in success branch
      const res = await service.get(endpointPath, {
        headers,
        validateStatus: (status) => status === 200 || status === 304,
      });

      // Helper: try to extract ETag from response headers or JSON body (some backends embed it)
      const extractETag = (r: any): string | null => {
        const headerEtag = r?.headers?.['etag'] || r?.headers?.ETag || r?.headers?.Etag;
        if (headerEtag) return headerEtag;
        // possible JSON locations
        return (
          r?.data?.headers?.ETag ||
          r?.data?.headers?.etag ||
          r?.data?.data?.headers?.ETag ||
          r?.data?.data?.headers?.etag ||
          r?.data?.etag ||
          r?.data?.ETag ||
          null
        );
      };

      if (res.status === 200) {
        // payload may be at res.data.data or res.data depending on server
        const payload: AppSettings | null = res?.data?.data ?? res?.data ?? null;
        const newETag = extractETag(res);

        console.log('SettingsService: Received new settings (200). ETag:', newETag);

        if (payload) {
          // persist both settings and etag (atomic-ish via Promise.all)
          try {
            const writes: Promise<void>[] = [];
            writes.push(EncryptedStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(payload)));
            if (newETag) writes.push(EncryptedStorage.setItem(ETAG_STORAGE_KEY, newETag));
            await Promise.all(writes);
          } catch (e) {
            console.warn('Failed to persist settings or etag:', e);
          }
        } else {
          console.warn('SettingsService: 200 OK but no payload found in response.');
        }

        return { data: payload, etag: newETag ?? null };
      }

      if (res.status === 304) {
        console.log('SettingsService: 304 Not Modified — loading cached settings.');
        try {
          const raw = await EncryptedStorage.getItem(SETTINGS_STORAGE_KEY);
          const cached = raw ? JSON.parse(raw) : null;
          // return cached (might be null if never saved)
          return { data: cached, etag: await EncryptedStorage.getItem(ETAG_STORAGE_KEY) };
        } catch (e) {
          console.warn('Failed to read cached settings on 304:', e);
          return { data: null, etag: await EncryptedStorage.getItem(ETAG_STORAGE_KEY) };
        }
      }

      // fallback (shouldn't reach due to validateStatus)
      return { data: null, etag: storedETag ?? null };
    } catch (error: any) {
      // axios/network error - try to return cached settings so UI can function
      console.warn('SettingsService: fetch failed, returning cache if available', error);
      try {
        const raw = await EncryptedStorage.getItem(SETTINGS_STORAGE_KEY);
        const cached = raw ? JSON.parse(raw) : null;
        const etag = await EncryptedStorage.getItem(ETAG_STORAGE_KEY);
        return { data: cached, etag };
      } catch (e) {
        console.error('Failed to read cached settings after fetch error:', e);
        return { data: null, etag: null };
      }
    }
  },
};

export default SettingsService;
