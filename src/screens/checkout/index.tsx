import React from 'react';
import {ActivityIndicator, ScrollView, Text, View} from 'react-native';
import {useTheme} from '@react-navigation/native';

import useCommonStyles from '@config/useCommonStyles';
import useStyles from './useStyles';
import OptimizedScene from '@components/optimizedScene';
import AddressModal from './addressModal';
import Payment from './payment';
import Pricing from './pricing';
import Address from './address';
import useCheckoutState from './useCheckoutState';
import {ROUTER} from '@src/navigations/routes';
import DynamicHeader from '@components/header';
import CheckoutHeader from '@components/header/checkoutHeader';

const Checkout: React.FC<any> = props => {
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const styles = useStyles();
  const {
    showAddressModal,
    setShowAddressModal,
    cart,
    isUpdatingAddress,
    onSelectAddress,
    onPlaceOrder,
    isPlacingOrder,
    orderPlacedModal,      // Use this object
    setOrderPlacedModal,   // Use this function
  } = useCheckoutState(props);

  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.background}}>
        <CheckoutHeader title="Checkout" />
      </DynamicHeader>
      <OptimizedScene>
        <>

          {isPlacingOrder && (
            <View style={styles.addressOverlay}>
              <ActivityIndicator color={colors.secondary} size={'large'} />
            </View>
          )}
          <AddressModal
            confirmOpen={showAddressModal.show}
            cancelAction={() => {
              setShowAddressModal({
                show: false,
              });
            }}
            selectedAddress={cart?.cart?.customer_address}
            onSelectAddress={onSelectAddress}
            isUpdatingAddress={isUpdatingAddress}
          />
          <View style={[styles.container]}>

            {cart?.cart_id ? (
              <View style={[styles.innerContainer]}>
                <ScrollView
                  contentContainerStyle={[commonStyles.scrollContent]}>
                  <View style={styles.selections}>
                    <Address
                      setShowAddressModal={setShowAddressModal}
                      cart={cart}
                    />

                  </View>
                  <Pricing cart={cart} onPlaceOrder={onPlaceOrder} />
                </ScrollView>
              </View>
            ) : (
              <View style={styles.emptyCartContainer}>
                <Text style={styles.emptyText} maxFontSizeMultiplier={1}>
                  No Items to Checkout
                </Text>
              </View>
            )}
          </View>
        </>
      </OptimizedScene>
    </>
  );
};
export default Checkout;
