import { useState, useCallback } from 'react';
import { useNavigation, useTheme } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import RazorpayCheckout from 'react-native-razorpay';

import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { selectUser } from '@src/store/slices/user';
import { getCart } from '@src/store/slices/cart';
import CheckoutService from '@src/services/checkout.service';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import showToast from '@src/utils/showToast';

/**
 * A dedicated, reusable hook to process payments for a given Sales Order.
 * It handles the entire payment flow including API calls, Razorpay SDK,
 * and navigating to the final status screen.
 */
export const usePaymentProcessor = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { colors } = useTheme();
  const { user } = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const [isProcessing, setIsProcessing] = useState(false);

  const processPaymentForOrder = useCallback(async (salesOrderId: string) => {
    if (!salesOrderId) {
      showToast('Cannot process payment without an Order ID.');
      return;
    }

    let integrationRequest = '';
    setIsProcessing(true);

    try {
      console.log(`Processing payment for Sales Order: ${salesOrderId}`);
      const initiationResponse: any = await CheckoutService.initiatePayment({ sales_order_id: salesOrderId });

      if (initiationResponse.status_code !== 200 || !initiationResponse.data?.gateway?.order_id) {
        throw new Error('Could not get payment details from the server.');
      }
      integrationRequest = initiationResponse.data.integration_request;

      const { gateway, intent } = initiationResponse.data;
      const options = {
        description: intent.description,
        currency: intent.currency,
        key: gateway.key_id,
        amount: String(Math.round(intent.amount * 100)),
        name: intent.title,
        order_id: gateway.order_id,
        prefill: {
          email: user?.email || '',
          contact: user?.mobile_no || '9999999999',
          name: user?.full_name || '',
        },
        theme: { color: colors.primary },
      };

      const paymentResponse = await RazorpayCheckout.open(options);

      const verificationParams = {
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        integration_request: integrationRequest,
      };

      const finalOrderResponse: any = await CheckoutService.confirmPayment(verificationParams);

      if (finalOrderResponse.message.status_code === 200) {
        dispatch(getCart({ isUpdateCart: true }));
        navigation.replace(ROUTER.ORDER_STATUS, { status: 'success', salesOrderId });
      } else {
        throw new Error(finalOrderResponse.message || 'Payment confirmation failed.');
      }

    } catch (error: any) {
      console.log('Payment Error/Cancellation caught:', JSON.stringify(error, null, 2));
      dispatch(getCart({ isUpdateCart: true }));

      if (error.code === 0 && salesOrderId && integrationRequest) {
        try {
          await CheckoutService.handlePaymentFailure({
            integration_request: integrationRequest,
            error_code: String(error.code),
            description: error.description,
          });
        } catch (backendError) {
          console.error("Failed to notify backend of payment failure:", backendError);
        } finally {
          const finalStatus = error.error?.reason === 'payment_error' ? 'failed' : 'cancelled';
          navigation.replace(ROUTER.ORDER_STATUS, { status: finalStatus, salesOrderId });
        }
      } else {
        navigation.replace(ROUTER.ORDER_STATUS, { status: 'failed', salesOrderId });
      }
    } finally {
      setIsProcessing(false);
    }
  }, [user, colors, navigation, dispatch]);

  return { processPaymentForOrder, isProcessing };
};
