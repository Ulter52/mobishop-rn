import service from '@services/index'; // Import the service module
import Config from 'react-native-config';

// Define types for better type safety
interface RawBlock {
  name: string;
  type: string;
  values: string; // JSON string from the API
}

interface HomepageApiResponse {
  message: {
    page: string;
    title: string;
    blocks: RawBlock[];
  };
}

const HomepageService = {
  getHomepage: async () => {
    console.log('[HomepageService] 🚀 Starting homepage data fetch...');
    console.log('HomepageService URL:', `${service.defaults.baseURL}${Config.HOME}`);
    try {
      const response: any = await service.get(Config.HOME!);
      console.log('[HomepageService] ✅ Raw API Response Received:', JSON.stringify(response, null, 2));

      const data = response?.data?.message

      if (data && Array.isArray(data.blocks)) {
        const transformedBlocks = data.blocks.map(block => {
          try {
            return {
              ...block,
              values: JSON.parse(block.values),
            };
          } catch (error) {
            console.error(`[HomepageService] ❌ ERROR parsing JSON for block: ${block.name}`, error);
            return block; // Return unparsed on error
          }
        });

        const finalData = {
          ...response.message,
          blocks: transformedBlocks,
        };
        console.log('[HomepageService] ✨ Transformed Data:', JSON.stringify(finalData, null, 2));
        return finalData;
      }

      console.warn('[HomepageService] ⚠️ Response format is invalid.');
      return null;
    } catch (error) {
      //console.error('[HomepageService] ❌ CRITICAL: Failed to fetch homepage data:', error);
      throw error;
    }
  },
};

export default HomepageService;
