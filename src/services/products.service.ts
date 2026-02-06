import service from '@services/index';
import Config from 'react-native-config';

const ProductService = {
  getAllProducts: async (params?: {start?: number}) => {
    try {
      const res = await service.get(Config.GET_ALL_PRODUCTS!, {params});
      return res?.data;
    } catch (error) {
      return error;
    }
  },
  getAllProductsWithFilters: async (params: {
    field_filters?: any;
    attribute_filters?: any;
    start?: number;
    item_group?: string;
    search?: string;
  }) => {
    try {
      const res = await service.get(Config.GET_PRODUCTS_WITH_FILTERS!, {
        params,
      });
      // Fetch ratings for each product
      const productsWithRatings = await Promise.all(
        res?.data?.data.map(async (product: any) => {
          const ratingData = await ProductService.getProductRating(product.item_code);
          console.log('getProductRating - Rating Data for', product.item_code, ':', ratingData); // Log rating data for each product
          return { ...product, ...ratingData };
        })
      );
      return { ...res?.data, data: productsWithRatings };
    } catch (error) {
      return error;
    }
  },

  // Modified method to fetch product rating and total reviews
  getProductRating: async (item_code: string) => {
    try {
      const res = await service.get(Config.GET_PRODUCT_REVIEWS!, {
        params: { item_code, start: '', end: '' }, // Assuming you need to pass start and end
      });
  console.log('getProductRating - API Response for', item_code, ':', res); // Log the API response
          console.log('getProductRating - API Response Data for', item_code, ':', res?.data); // Log the API response data
      return {
        rating: res?.data?.data?.average_rating || 0, // Return 0 if no rating
        total_reviews: res?.data?.data?.total_reviews || 0, // Return 0 if no reviews
      };
    } catch (error) {
      console.error('Error fetching rating:', error);
      return { rating: 0, total_reviews: 0 }; // Return 0 in case of error
    }
  },
  getAllProductsWithCategory: async (params: {
    start?: number;
    item_group?: string;
  }) => {
    try {
      const res = await service.get(Config.GET_PRODUCTS_WITH_CATEGORIES!, {
        params,
      });
      return res?.data;
    } catch (error) {
      return error;
    }
  },
  getCategories: async () => {
    try {
      const res = await service.get(Config.GET_CATEGORIES!);
      console.log('getCategories - API Response:', res?.data); // Log the API response
      return res?.data;
    } catch (error) {
      return error;
    }
  },
  getAllCategories: async () => {
    try {
      const res = await service.get(Config.GET_ALL_CATEGORIES!);
      return res?.data;
    } catch (error) {
      return error;
    }
  },

  searchProducts: async (params: {
        search_term?: string;
        filters?: Record<string, string[]>;
        page?: number; // <-- Add page
        sort_by?: string; // <-- Add sort_by
        sort_order?: 'asc' | 'desc'; // <-- Add sort_order
      }) => {
        try {
          //const PAGE_SIZE = 10; // This should ideally match the one in the slice or come from settings

          // The backend expects `start`, not `page`. We calculate it here.
          // API is 1-based, our state is 0-based.
          const apiPage = (params.page || 0) + 1;
          //const start = page * PAGE_SIZE;

          const apiParams = {
              search_term: params.search_term,
              filters: params.filters,
              //start: start,
              page: apiPage,
              //page_size: PAGE_SIZE, // Pass the page_size to the API
              sort_by: params.sort_by,
              sort_order: params.sort_order,
          };

          console.log('Calling REAL POST API with params:', apiParams);
          const res = await service.post(Config.REDISEARCH_PRODUCTS!, apiParams);
          return res?.data;
        } catch (error) {
          return error;
        }
      },

  getSearchSuggestions: async (params: { search_term: string }) => {
      try {
        // NOTE: This should be a GET request to the new endpoint you created.
        const res = await service.get(Config.GET_SEARCH_SUGGESTIONS!, { params });
        // The backend returns a simple array of strings directly, so we return that.
        // The `res.data` from frappe is nested, so we look for `res.data.data`
        if (res?.data?.data && Array.isArray(res.data.data)) {
          return res.data.data;
        }
        return []; // Return empty array if the format is unexpected
      } catch (error) {
        console.error('Error fetching search suggestions:', error);
        // Return an empty array on failure so the UI doesn't crash.
        return [];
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
  getReviews: async (params: {
    item_code: string;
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
  addReviews: async (params: {
    item_code: string;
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

export default ProductService;
