import service from '@services/index';
import Config from 'react-native-config';

const GroupService = {
  getCategories: async () => {
    try {
      const res = await service.get(Config.GET_ALL_ITEM_GROUPS!);
      console.log('getCategories - API Response:', res?.data); // Log the API response
      return res?.data;
    } catch (error) {
      return error;
    }
  },

};

export default GroupService;
