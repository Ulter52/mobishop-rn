import React from 'react';
import { View, Text, Pressable, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, useTheme } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import useStyles from './useStyles';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import CustomStatusBar from '@src/components/customStatusBar';
import { usePaymentProcessor } from '@src/hooks/usePaymentProcessor';

type OrderStatusRouteProp = {
  key: string;
  name: string;
  params: {
    status: 'success' | 'failed' | 'cancelled';
    salesOrderId: string;
  };
};

const OrderStatusScreen: React.FC = () => {
  const styles = useStyles();
  const { colors } = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<OrderStatusRouteProp>();
  const { status, salesOrderId } = route.params;

  // --- 2. Use the payment processor hook ---
  const { processPaymentForOrder, isProcessing } = usePaymentProcessor();

  // --- 3. Define the "Try Again" action ---
  const handleTryAgain = () => {
    // Directly call the payment function for the existing order ID
    processPaymentForOrder(salesOrderId);
  };

  const content = {
    success: {
      animation: require('@assets/anim/payment_success.json'),
      title: 'Payment Successful!',
      message: `Your order ${salesOrderId} has been placed successfully.`,
      buttonPrimaryText: 'Go To My Orders',
      buttonPrimaryAction: () => navigation.replace(ROUTER.ORDERS!),
    },
    failed: {
      animation: require('@assets/anim/payment_failed.json'),
      title: 'Payment Failed',
      message: `We couldn't process the payment for order ${salesOrderId}. Please try again.`,
      buttonPrimaryText: 'Try Again',
      // --- 4. Point the action to our new handler ---
      buttonPrimaryAction: handleTryAgain,
    },
    cancelled: {
      animation: require('@assets/anim/payment_failed.json'),
      title: 'Order Cancelled',
      message: `The payment process for order ${salesOrderId} was cancelled.`,
      buttonPrimaryText: 'Go To My Orders',
      buttonPrimaryAction: () => navigation.replace(ROUTER.ORDERS!),
    },
  };

  const currentContent = content[status];

  const handleContinueShopping = () => {
    navigation.replace(ROUTER.HOME_NAV as keyof RootStackParamList);
  };

  // --- 5. Render a full-screen loader while processing the retry ---
  if (isProcessing) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.secondary} />
        <Text style={styles.loaderText}>Processing Payment...</Text>
      </View>
    );
  }

  return (
    <>
      <CustomStatusBar
        color={colors.background}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <LottieView
            source={currentContent.animation}
            autoPlay
            loop={status !== 'success'}
            style={styles.lottie}
          />
          <Text style={styles.title}>{currentContent.title}</Text>
          <Text style={styles.message}>{currentContent.message}</Text>

          <Pressable
            style={[styles.btn, styles.primaryBtn]}
            onPress={currentContent.buttonPrimaryAction}>
            <Text style={[styles.btnText, styles.primaryBtnText]}>
              {currentContent.buttonPrimaryText}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.btn, styles.secondaryBtn]}
            onPress={handleContinueShopping}>
            <Text style={[styles.btnText, styles.secondaryBtnText]}>
              Continue Shopping
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </>
  );
};

export default OrderStatusScreen;
