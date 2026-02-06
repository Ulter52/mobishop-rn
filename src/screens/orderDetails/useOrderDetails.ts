import showToast from '@src/utils/showToast';
import {useCallback, useEffect, useState} from 'react';
import OrderService from '@src/services/order.service';

function useOrderDetailState(props: any) {
  // --- 1. HOOKS MOVED TO THE TOP ---
  // All hooks must be called at the top level, before any returns or conditions.
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getOrder = useCallback((orderId: string) => {
    // The loading state is set to true at the beginning of the fetch.
    setLoading(true);
    OrderService.getOrderDetails(orderId)
      .then(async (res: any) => {
        if (res?.status_code === 200) {
          setOrder(res?.data);
        } else {
          // It's better to show an error than empty data on failure.
          throw new Error(res.message);
        }
      })
      .catch(err => {
        showToast(err.message || 'something went wrong');
        // Setting order to null ensures the UI shows a clear error state
        // instead of trying to render with partial or empty data.
        setOrder(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (props.route?.params?.orderId) {
      getOrder(props.route?.params?.orderId);
    } else {
      // If there's no orderId, we should stop loading and show an empty state.
      setLoading(false);
    }
  }, [getOrder, props.route?.params?.orderId]);

  // --- 2. HOOKS REMOVED FROM HERE ---
  // const [order, setOrder] = useState<any>(null);
  // const [loading, setLoading] = useState(true);

  return {
    getOrder,
    loading,
    order,
  };
}

export default useOrderDetailState;
