import service from '@services/index';
import Config from 'react-native-config';

const CategoriesService = {
  /**
   * Fetches the details for a specific item group.
   * This is useful for pages that display products belonging to a certain category.
   * @param params - An object containing the name of the item group.
   * @returns The API response data for the item group.
   */
  getAllItemGroups: async () => {
    try {
      // --- 2. REMOVE THE SECOND ARGUMENT FROM THE GET CALL ---
      const res = await service.get(Config.GET_ALL_ITEM_GROUPS!);

      // Log the response for debugging purposes
      console.log('Response from getAllItemGroups API:', JSON.stringify(res.data, null, 2));

      return res?.data;
    } catch (error) {
      // Updated error log for clarity
      console.error('Failed to fetch all item groups:', error);
      // It's good practice to re-throw or handle the error as needed
      throw error;
    }
  },

};

export default CategoriesService;
