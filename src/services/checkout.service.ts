import service from '@services/index';
import Config from 'react-native-config';

const CheckoutService = {
  /**
   * Converts the current cart into a Sales Order on the backend.
   * This is the first step of the checkout process.
   * @param params An object containing the cart_id.
   * @returns The API response containing the new sales_order_id.
   */
  finalizeSalesOrder: async () => {
    try {
      console.log('Calling finalizeSalesOrder');
      // This uses the 'FINALIZE_SALES_ORDER' variable from your .env file
      const res = await service.post(Config.FINALIZE_SALES_ORDER!);
      console.log('finalizeSalesOrder response:', res?.data);
      return res?.data;
    } catch (error) {
      console.error('Error in CheckoutService.finalizeSalesOrder:', error);
      throw error;
    }
  },

  /**
   * Initiates payment for an existing Sales Order.
   * @param params An object containing the sales_order_id.
   * @returns The API response with Razorpay gateway details.
   */
  initiatePayment: async (params: { sales_order_id: string }) => {
    try {
      // Now this log will execute correctly.
      console.log('1. Inside initiatePayment try block. Params:', JSON.stringify(params, null, 2));

      const res = await service.post(Config.INITIATE_PAYMENT!, params);

      console.log('2. service.post call successful. Full response:', JSON.stringify(res, null, 2));
      console.log('3. Response.data from backend:', JSON.stringify(res.data, null, 2));

      return res?.data;

    } catch (error: any) {
      console.error('CRITICAL ERROR in CheckoutService.initiatePayment:', JSON.stringify(error.response?.data || error.message || error, null, 2));
      throw error;
    }
  },

  /**
   * Confirms the payment on the backend after the client receives a
   * successful response from the Razorpay SDK. This step involves sending
   * the payment details and signature for server-side verification.
   *
   * @param params An object containing Razorpay IDs, signature, and the app's cart_id.
   * @returns The final order confirmation from the backend.
   */
  confirmPayment: async (params: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    integration_request: string;
  }) => {
    try {
      console.log('Calling confirmPayment with params:', params);
      // This endpoint on your backend will verify the signature and create the Sales Order.
      const res = await service.post(Config.CONFIRM_PAYMENT!, params);
      return res?.data;
    } catch (error) {
      console.error('Error in CheckoutService.confirmPayment:', error);
      throw error;
    }
  },

  /**
     * Notifies the backend that a payment attempt has failed or was cancelled.
     * This is used for logging and reconciliation purposes.
     *
     * @param params An object containing the integration_request and error details.
     * @returns The API response.
  */
    handlePaymentFailure: async (params: {
      integration_request: string;
      error_code: string;
      description: string;
    }) => {
      try {
        console.log('Calling handlePaymentFailure with params:', params);
        // Use the new HANDLE_PAYMENT_FAILURE variable from your .env file
        const res = await service.post(Config.HANDLE_PAYMENT_FAILURE!, params);
        console.log('handlePaymentFailure response:', res?.data);
        return res?.data;
      } catch (error) {
        // We log this error but don't re-throw it, as failing to log a failure
        // should not block the user from seeing the final status screen.
        console.error('Error in CheckoutService.handlePaymentFailure:', error);
      }
    },
};

export default CheckoutService;
