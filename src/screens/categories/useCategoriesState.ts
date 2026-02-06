// C:/Users/dayas/MobiShop/src/screens/categories/useCategoriesState.ts
import {useEffect, useState, useCallback} from 'react';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import {getCategories} from '@src/store/slices/categories';
import ProductService from '@src/services/products.service';

/**
 * A hook to manage and provide category data from the Redux store,
 * and also handle fetching product previews for leaf categories.
 */
function useCategoriesState() {
  const dispatch = useAppDispatch();

  // --- State from Redux ---
  const {
    categories,
    categoriesLoading: loading,
    categoriesError: error,
  } = useAppSelector(state => state.categories);

  // --- Local State for this hook ---
  const [previewProducts, setPreviewProducts] = useState<any[]>([]);
  const [isProductLoading, setIsProductLoading] = useState(false);

  useEffect(() => {
    // Fetch categories from Redux if they aren't there
    if (categories.length === 0) {
      dispatch(getCategories());
    }
  }, [dispatch, categories.length]);

  // --- Function to fetch product previews ---
  const fetchPreviewProducts = useCallback(async (category: any) => {
    if (!category || (category.children && category.children.length > 0)) {
        // Not a leaf category, or category is null, so clear products
        setPreviewProducts([]);
        return;
    }

    setIsProductLoading(true);
    setPreviewProducts([]);
    try {
      const response: any = await ProductService.getAllProductsWithFilters({
        item_group: category.name,
        start: 0,
      });

      if (response && response.status_code === 200 && response.data) {
        setPreviewProducts(response.data.slice(0, 5));
      } else {
        console.log("ProductService.getAllProductsWithFilters response did not have expected structure:", response);
        setPreviewProducts([]);
      }
    } catch (e) {
      console.error("Failed to fetch preview products:", e);
      setPreviewProducts([]);
    } finally {
      setIsProductLoading(false);
    }
  }, []); // Empty dependency array means this function is created only once

  return {
    categories,
    loading,
    error,
    // --- Expose new state and the fetch function ---
    previewProducts,
    isProductLoading,
    fetchPreviewProducts,
  };
}

export default useCategoriesState;
