import service from '@services/index';
import Config from 'react-native-config';

const ReviewService = {
  // method to fetch items for review
  getItemsListForReview: async (params: {username: string}) => {
    try {
        console.log('ReviewService.getItemsListForReview - Request Params:', params);
      const res = await service.get(Config.GET_ITEMS_LIST_FOR_REVIEW!, {params});
      console.log('ReviewService.getItemsListForReview - Response:', res);
      return res?.data;
    } catch (error) {
      console.error('Error fetching items for review:', error);
      return error; // Re-throw the error to be handled by the caller
    }
  },
  getProductDetails: async (params: {item_code: string}) => {
      try {
        const res = await service.get(Config.GET_PRODUCT_DETAILS!, {params});
        return res?.data;
      } catch (error) {
        return error;
      }
    },
    getProductReviews: async (params: {
      item_code: string;
      customer: string;
      start: number;
      end: number;
    }) => {
      try {
        const res = await service.get(Config.GET_PRODUCT_REVIEWS!, {params});
        return res?.data;
      } catch (error) {
        return error;
      }
    },
    addProductReviews: async (params: {
      item_code: string;
      customer: string;
      title: string;
      rating: number;
      comment: string;
    }) => {
      try {
        const res = await service.post(Config.ADD_PRODUCT_REVIEW!, params);
        return res?.data;
      } catch (error) {
        return error;
      }
    },
};

export default ReviewService;