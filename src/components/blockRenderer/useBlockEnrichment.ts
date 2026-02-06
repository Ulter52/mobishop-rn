import { useState, useEffect } from 'react';
import EntityService, { WebsiteItem, ItemGroup } from '@src/services/entity.service';

// Define the types of enrichment this hook can perform
type EnrichmentType = 'product' | 'category';

// Define a mapping from the enrichment type to the keys it should look for
const KEY_PREFIX_MAP: Record<EnrichmentType, string> = {
  product: 'item_',
  category: 'category_', // Assuming 'category_' for slide
  // We can add more, e.g., for CategoryGrid if it's different
  // categoryGrid: 'Group_',
};

/**
 * A generic hook to fetch details for products or categories for a block component.
 * @param values The raw 'values' object from the block.
 * @param type The type of data to enrich: 'product' or 'category'.
 * @param customKeyPrefix (Optional) A custom prefix if the block doesn't follow the standard.
 * @returns Enriched data (products or categories) and a loading state.
 */
export const useBlockEnrichment = <T extends EnrichmentType>(
  values: { [key: string]: any },
  type: T,
  customKeyPrefix?: string
): { data: T extends 'product' ? WebsiteItem[] : ItemGroup[]; isLoading: boolean } => {
  
  const [data, setData] = useState<WebsiteItem[] | ItemGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      // Determine the key prefix to use for finding the items in the 'values' object.
      // Use the custom prefix if provided, otherwise fall back to our map.
      const keyPrefix = customKeyPrefix || KEY_PREFIX_MAP[type];

      // 1. Extract the codes/names from the 'values' object.
      const itemIdentifiers = Object.keys(values)
        .filter(key => {
          // Special rule for products to ignore 'item_group' and 'item_image_'
          if (type === 'product') {
            return key.startsWith(keyPrefix) && !key.startsWith('item_image_') && !key.startsWith('item_group');
          }
          return key.startsWith(keyPrefix);
        })
        .map(key => values[key])
        .filter(Boolean);

      if (itemIdentifiers.length > 0) {
        let enrichedData: (WebsiteItem | ItemGroup)[] = [];
        
        // 2. Call the correct service function based on the type.
        if (type === 'product') {
          enrichedData = await EntityService.getWebsiteItemsBatch(itemIdentifiers);
        } else if (type === 'category') {
          enrichedData = await EntityService.getItemGroupsBatch(itemIdentifiers);
        }

        // 3. Create a map for easy lookup to maintain order.
        // We need to check which key to use for the map.
        const detailsMap = new Map<string, WebsiteItem | ItemGroup>();
        if (type === 'product') {
          (enrichedData as WebsiteItem[]).forEach(p => detailsMap.set(p.website_item, p));
        } else {
          (enrichedData as ItemGroup[]).forEach(g => detailsMap.set(g.name, g));
        }
        
        // 4. Map the original identifiers to the enriched data.
        const finalData = itemIdentifiers
          .map(id => detailsMap.get(id))
          .filter(Boolean) as (WebsiteItem[] | ItemGroup[]);

        setData(finalData);
      }
      setIsLoading(false);
    };

    fetchDetails();
  }, [values, type, customKeyPrefix]); // Re-run if any of these change.

  return { data, isLoading } as any; // Cast to the correct return type
};
