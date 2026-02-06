import CheckoutService from '@src/services/checkout.service';
import { useAppSelector, useAppDispatch } from '@src/store/hooks';
import { getCart } from '@src/store/slices/cart';
import showToast from '@src/utils/showToast';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import CartService from '@src/services/cart.service';
import { ROUTER } from '@src/navigations/routes';
// --- 1. Import the new hook ---
import { usePaymentProcessor } from '@src/hooks/usePaymentProcessor';

function useCheckoutState(_props: any) {
  const { cart } = useAppSelector(state => state.cart);
  const dispatch = useAppDispatch();
  const navigation = useNavigation();

  // --- 2. Use the new payment hook ---
  const { processPaymentForOrder, isProcessing: isPlacingOrder } = usePaymentProcessor();

  const [showAddressModal, setShowAddressModal] = useState({ show: false });
  const [isUpdatingAddress, setIsUpdatingAddress] = useState(false);

  // onSelectAddress can remain here as it is specific to the checkout flow
  const onSelectAddress = async (address_name: string) => {
    setIsUpdatingAddress(true);
    try {
      const res: any = await CartService.selectAddress({ address_name });
      if (res.status_code === 200) {
        await dispatch(getCart({ isUpdateCart: true }));
        setShowAddressModal({ show: false });
      } else {
        throw new Error(res.message || '');
      }
      setIsUpdatingAddress(false);
    } catch (err) {
      setIsUpdatingAddress(false);
      showToast((err as any).message || 'Something went wrong');
    }
  };

  // --- 3. `onPlaceOrder` is now incredibly simple ---
  const onPlaceOrder = async () => {
    if (!cart?.cart?.customer_address) {
      showToast("Please select a delivery address");
      return;
    }

    try {
      console.log('Creating a new Sales Order...');
      const finalizedOrderResponse: any = await CheckoutService.finalizeSalesOrder();
      if (finalizedOrderResponse?.data?.status_code !== 'success' || !finalizedOrderResponse?.data?.sales_order_id) {
        throw new Error('Failed to create order. Please try again.');
      }
      const newSalesOrderId = finalizedOrderResponse.data.sales_order_id;

      // Now, just call the reusable payment function
      await processPaymentForOrder(newSalesOrderId);

    } catch (error: any) {
      // Handle errors from finalizeSalesOrder itself
      console.log('Pre-payment flow error:', error);
      // This cast is needed because the base navigation type is generic
      (navigation as any).replace(ROUTER.ORDER_STATUS, { status: 'failed', salesOrderId: '' });
    }
  };

  return {
    showAddressModal,
    setShowAddressModal,
    cart,
    isUpdatingAddress,
    onSelectAddress,
    onPlaceOrder,
    isPlacingOrder, // This now comes from the usePaymentProcessor hook
  };
}

export default useCheckoutState;
