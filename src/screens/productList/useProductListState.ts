import {useEffect, useState} from 'react';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import {
  fetchProductsByFilter,
  selectProductList,
  selectProductListStatus,
  selectSearchTerm,
} from '@src/store/slices/productList';

const useProductListState = () => {
  const dispatch = useAppDispatch();

  // State for controlling the filter modal
  const [isFilterVisible, setFilterVisible] = useState(false);

  // Selectors to get data from the Redux store
  const products = useAppSelector(selectProductList);
  const status = useAppSelector(selectProductListStatus);
  const searchTerm = useAppSelector(selectSearchTerm);

  // Fetch initial data when the component first mounts
  //useEffect(() => {
    // Dispatch with a search term to simulate the initial user search
    //dispatch(fetchProductsByFilter({search_term: 'hp'}));
  //}, [dispatch]);

  // Return all the state and handlers the UI will need
  return {
    products,
    status,
    isFilterVisible,
    setFilterVisible,
    searchTerm,
  };
};

export default useProductListState;
