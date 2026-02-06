import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import {useTheme, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import useCommonStyles from '@config/useCommonStyles';
import useStyles from './useStyles';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';
import getImagePath from '@src/utils/getPath';
import useOrderDetailState from './useOrderDetails';
import {RootStackParamList, ROUTER} from '@src/navigations/routes';
import { usePaymentProcessor } from '@src/hooks/usePaymentProcessor';

const OrderDetails = (props: any) => {
  const {colors} = useTheme();
  const commonStyles = useCommonStyles(true);
  const styles = useStyles();
  const {loading, order} = useOrderDetailState(props);
  const {navigate} =
    useNavigation<StackNavigationProp<RootStackParamList>>();
  const { processPaymentForOrder, isProcessing } = usePaymentProcessor();
  const showPayButton = order?.status === 'To Pay';
  const showInvoiceButton = order?.status === 'Completed';
  const handleRetryPayment = () => {
    // Directly call the payment function for the existing order ID
    processPaymentForOrder(order.name);
  };

  if (loading || isProcessing) {
    return (
      <>
      {/* It's good practice to show the header even on the loading screen */}
      <DynamicHeader background={{type: 'solid', color: colors.background}}>
        <CommonHeader title="Order Details" />
      </DynamicHeader>
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        {/* Optional: Show a different text during payment */}
        <Text style={{ marginTop: 10, color: colors.text }}>
            {isProcessing ? 'Processing Payment...' : 'Loading Order...'}
        </Text>
      </View>
      </>
    );
  }

  // --- Show an empty or error state if the order failed to load ---
  if (!order) {
    return (
         <>
          <DynamicHeader background={{type: 'solid', color: colors.background}}>
            <CommonHeader title="Order Details" />
          </DynamicHeader>
          <View style={styles.loaderContainer}>
             <Text style={{color: colors.text}}>Could not load order details.</Text>
          </View>
        </>
    )
  }

  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.primary}}>
        <CommonHeader title="Order Details" />
      </DynamicHeader>

      <View style={[commonStyles.container, styles.container]}>
        <FlatList
          data={order?.items || []}
          keyExtractor={item => item.item_code}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}

          /* ---------------- HEADER ---------------- */
          ListHeaderComponent={
            <>
              {/* Order ID */}
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>Order ID</Text>
                <Text style={styles.orderId}>#{order?.name}</Text>
              </View>

              {/* Ordered Items */}
              <View style={[styles.card, styles.itemsHeader]}>
                <Text style={styles.sectionTitle}>Ordered Items</Text>
              </View>
            </>
          }

          /* ---------------- ITEMS ---------------- */
          renderItem={({item}) => (
            <Pressable
              style={styles.itemCard}
              onPress={() =>
                navigate(ROUTER.PDP as keyof RootStackParamList, {
                  item_code: item.item_code,
                })
              }>
              <Image
                source={{uri: getImagePath(item.image)}}
                style={styles.itemImg}
                resizeMode="cover"
              />

              <View style={styles.itemInfo}>
                <Text numberOfLines={1} style={styles.productTitle}>
                  {item.item_name}
                </Text>
                <Text style={styles.price}>
                  ₹{item.price_list_rate} ₹{item.rate}
                </Text>
                <Text style={styles.qty}>Qty {item.qty}</Text>
              </View>

              <Pressable style={styles.returnButton}>
                <Text style={styles.returnText}>Return</Text>
              </Pressable>
            </Pressable>
          )}

          /* ---------------- FOOTER ---------------- */
          ListFooterComponent={
            <>
              {/* Delivery Details */}
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>Delivery Details</Text>
                <Text style={styles.detailText}>
                  {order?.customer_name}, {order?.customer_mobile}
                </Text>
                <Text style={styles.detailText}>
                  {order?.shipping_address}
                </Text>
              </View>

              {/* Price Details */}
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>Price Details</Text>
                <View style={styles.priceDetailsContent}>
                    <PriceRow
                      label="Net Total"
                      value={`${order?.currency} ${order?.net_total}`}
                    />

                    {(order?.taxes || []).map((tax: any) => (
                      <PriceRow
                        key={tax.name}
                        label={tax.description}
                        value={`${order?.currency} ${tax.tax_amount}`}
                      />
                    ))}

                    <PriceRow
                      label="Grand Total"
                      value={`${order?.currency} ${order?.grand_total}`}
                    />

                    <PriceRow
                      label="Rounded Total"
                      value={`${order?.currency} ${order?.rounded_total}`}
                      bold
                    />
                </View>
              </View>

              {/* Spacer so last card is not hidden by CTA */}
              {(showPayButton || showInvoiceButton) && (
                <View style={styles.bottomSpacer} />
              )}
            </>
          }
        />

        {/* ---------------- STICKY CTA ---------------- */}
        {(showPayButton || showInvoiceButton) && (
          <View style={styles.stickyFooter}>
            <Pressable
              style={styles.ctaButton}
              onPress={showPayButton ? handleRetryPayment : () => { /* Handle Download Invoice */ }}
              disabled={isProcessing} // Disable button while processing payment
              >
              <Text style={styles.ctaText}>
                {showPayButton ? 'Retry Payment' : 'Download Invoice'}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </>
  );
};

const PriceRow = ({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => {
  const styles = useStyles();

  return (
    <View style={styles.priceRow}>
      <Text style={[styles.priceLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.priceValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
};

export default OrderDetails;
