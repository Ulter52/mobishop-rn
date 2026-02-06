import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { fetchHomepageData } from '@src/store/slices/homepage';
import { useEffect } from 'react';

function useHomeState() {
  const dispatch = useAppDispatch();

  // 1. Select the state directly from the Redux store
  const { blocks, isLoading } = useAppSelector(state => state.homepage);

  // 2. The refresh function will now just dispatch our thunk
  const refresh = () => {
    dispatch(fetchHomepageData());
  };

  // 3. On component mount, dispatch the action to fetch the data
  useEffect(() => {
    // Optional: Only fetch if blocks are not already loaded
    if (blocks.length === 0) {
      refresh();
    }
  }, []); // Runs once on mount

  return {
    blocks,
    loading: isLoading,
    refresh,
  };
}

export default useHomeState;
