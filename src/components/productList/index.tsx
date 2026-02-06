import React, { useEffect, useCallback, useRef } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import {
  selectProductList,
  selectProductListStatus,
  fetchProductsByFilter,
  selectSearchTerm,
  selectSortBy,
  selectSortOrder,
  // --- Import the new selectors for pagination ---
  selectProductListPage,
  selectTotalProductsFound,
} from '@src/store/slices/productList';
import { selectAppliedFilters } from '@src/store/slices/categories';
import useStyles from './useStyles';

import AnimatedListItem from '@src/components/animatedListItem';
import ProductGridItem from './productGridItem';

const ProductListComponent = () => {
  const styles = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();

  // --- All our state selectors ---
  const products = useAppSelector(selectProductList);
  const status = useAppSelector(selectProductListStatus);
  const appliedFilters = useAppSelector(selectAppliedFilters);
  const searchTerm = useAppSelector(selectSearchTerm);
  const sortBy = useAppSelector(selectSortBy);
  const sortOrder = useAppSelector(selectSortOrder);
  const currentPage = useAppSelector(selectProductListPage);
  const totalProducts = useAppSelector(selectTotalProductsFound);

  const lastFetchParams = useRef<string | null>(null);

    // This is the one and only effect responsible for the initial fetch (page 0).
    useEffect(() => {
      // Construct the API filters from the current Redux state.
      const apiFilters: Record<string, any> = {};
      if (appliedFilters.item_group) {
          apiFilters.item_group_tags = [appliedFilters.item_group];
      }
      if (appliedFilters.attribute_filters) {
          for (const key in appliedFilters.attribute_filters) {
              const value = appliedFilters.attribute_filters[key];
              if (value) {
                  apiFilters[key] = Array.isArray(value) ? value : [value];
              }
          }
      }

      const params: any = {
        search_term: searchTerm,
        filters: Object.keys(apiFilters).length > 0 ? apiFilters : undefined,
        sort_by: sortBy !== 'relevance' ? sortBy : undefined,
        sort_order: sortBy !== 'relevance' ? sortOrder : undefined,
        page: 0,
      };

      // 3. Create a stable, stringified version of the current search criteria.
      const currentParamsString = JSON.stringify({
          term: params.search_term,
          filters: params.filters,
          sort: params.sort_by,
          order: params.sort_order,
      });

      // 4. THE CORE LOGIC:
      // Only dispatch a new fetch if:
      // a) The search criteria have actually changed since the last fetch.
      // b) We are not already in the middle of loading.
      if (currentParamsString !== lastFetchParams.current && status !== 'loading') {
        // Remember the params we are about to use.
        lastFetchParams.current = currentParamsString;

        // Only dispatch if there is something to search or filter by.
        if (params.search_term || params.filters) {
            dispatch(fetchProductsByFilter(params));
        }
      }
    }, [appliedFilters, searchTerm, sortBy, sortOrder, dispatch, status]); // Add `status` to the dependency array.



  // --- This is the function for fetching MORE data ---
  const handleLoadMore = useCallback(() => {
    // Prevent fetching more if we are already loading, or if we have all the products
    if (status === 'fetching-more' || status === 'loading' || products.length >= totalProducts) {
      return;
    }
    
    // Construct the same filters for the next page
    const apiFilters: Record<string, any> = {};
        if (appliedFilters.item_group) {
            apiFilters.item_group_tags = [appliedFilters.item_group];
        }
        if (appliedFilters.attribute_filters) {
            for (const key in appliedFilters.attribute_filters) {
                const value = appliedFilters.attribute_filters[key];
                if (value) {
                    apiFilters[key] = Array.isArray(value) ? value : [value];
                }
            }
        }

    const nextPage = currentPage + 1;
    dispatch(fetchProductsByFilter({ 
        search_term: searchTerm, 
        filters: Object.keys(apiFilters).length > 0 ? apiFilters : undefined,
        page: nextPage,
        sort_by: sortBy !== 'relevance' ? sortBy : undefined,
        sort_order: sortBy !== 'relevance' ? sortOrder : undefined,
    }));
  }, [status, products.length, totalProducts, currentPage, dispatch, searchTerm, appliedFilters, sortBy, sortOrder]);


  // --- This function renders the loading spinner at the bottom ---
  const renderFooter = () => {
    if (status !== 'fetching-more') return null;
    return <ActivityIndicator style={{ marginVertical: 20 }} />;
  };


  if (status === 'loading') {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (status === 'failed') {
    return <Text style={styles.centered}>Failed to load products.</Text>;
  }

  if (status !== 'fetching-more' && (!products || products.length === 0)) {
    return <Text style={styles.centered}>No products found.</Text>;
  }

  // --- THE FLATLIST IS NOW UPDATED FOR PAGINATION ---
  return (
    <FlatList
      data={products}
      renderItem={({ item, index }) => (
        <AnimatedListItem
          index={index}
          styles={styles.productItemPressable}
          onPress={() =>
            navigation.navigate(ROUTER.PDP, { item_code: item.item_code })
          }
        >
          <ProductGridItem item={item} />
        </AnimatedListItem>
      )}
      keyExtractor={(item, index) => `${item.item_code}-${index}`} // Use index to guarantee unique keys across pages
      numColumns={2}
      contentContainerStyle={[styles.listContainer, { paddingBottom: 80 }]}
      // --- Pagination Props ---
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5} // Trigger when halfway through the last item
      ListFooterComponent={renderFooter}
    />
  );
};

export default ProductListComponent;
