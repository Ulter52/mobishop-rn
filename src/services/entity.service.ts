import service from '@services/index';
import Config from 'react-native-config';

// --- Interfaces (No Change) ---
export interface WebsiteItem { /*...*/ }
export interface ItemGroup { /*...*/ }

// --- START OF OPTIMIZATION: Caching Layer ---
// A simple in-memory cache object.
const cache = {
  products: new Map<string, WebsiteItem>(),
  categories: new Map<string, ItemGroup>(),
};
// --- END OF OPTIMIZATION ---


const EntityService = {
  getWebsiteItemsBatch: async (
    websiteItems: string[],
  ): Promise<WebsiteItem[]> => {
    // --- START OF OPTIMIZATION: Cache Logic ---
    const itemsToFetch = websiteItems.filter(id => !cache.products.has(id));
    console.log(`[Cache] Products: ${websiteItems.length - itemsToFetch.length} found in cache. Fetching ${itemsToFetch.length} new items.`);

    if (itemsToFetch.length > 0) {
      // Only make an API call if there are items not in the cache
      try {
        const response: any = await service.post(Config.GET_WEBSITE_ITEM_DETAILS!, {
          website_item_list: itemsToFetch,
        });

        const responseData = response?.data?.data || response?.data;
        const productsData = responseData?.products;

        if (productsData && Array.isArray(productsData)) {
          // Process and add the newly fetched items to the cache
          productsData.forEach((item: any) => {
            if (item.status === 'success' && item.data?.product_info) {
              const image = item.data.slideshow?.[0]?.image;
              const product: WebsiteItem = {
                website_item: item.website_item,
                ...item.data.product_info,
                image: image || undefined,
              };
              cache.products.set(product.website_item, product);
            }
          });
        }
      } catch (error) {
        console.error('[EntityService] 💥 CRITICAL ERROR during product fetch:', error);
      }
    }
    // Return all requested items by retrieving them from the cache, respecting the original order.
    return websiteItems.map(id => cache.products.get(id)).filter((p): p is WebsiteItem => !!p);
    // --- END OF OPTIMIZATION ---
  },

  getItemGroupsBatch: async (
    itemGroupList: string[],
  ): Promise<ItemGroup[]> => {
    // --- START OF OPTIMIZATION: Cache Logic ---
    const groupsToFetch = itemGroupList.filter(id => !cache.categories.has(id));
    console.log(`[Cache] Categories: ${itemGroupList.length - groupsToFetch.length} found in cache. Fetching ${groupsToFetch.length} new groups.`);

    if (groupsToFetch.length > 0) {
      try {
        const response: any = await service.post(Config.GET_ITEM_GROUP_DETAILS!, {
          item_group_list: groupsToFetch,
        });

        const responseData = response?.data?.data || response?.data;
        if (responseData && Array.isArray(responseData)) {
          // Add newly fetched categories to the cache
          (responseData as ItemGroup[]).forEach(group => {
            cache.categories.set(group.name, group);
          });
        }
      } catch (error) {
        console.error('[EntityService] 💥 CRITICAL ERROR during item group fetch:', error);
      }
    }
    // Return all requested groups from the cache, respecting order.
    return itemGroupList.map(id => cache.categories.get(id)).filter((g): g is ItemGroup => !!g);
    // --- END OF OPTIMIZATION ---
  },
};

export default EntityService;
