import React from 'react';
import {Text, View, FlatList, Pressable, Image} from 'react-native';
import {useTheme} from '@react-navigation/native';
import useStyles from './useStyles';
import useCommonStyles from '@config/useCommonStyles';
import OptimizedScene from '@components/optimizedScene';
import AnimatedListItem from '@components/animatedListItem';
import {ROUTER} from '@navigations/routes';
import Item from './item';
import useGetOrientation from '@utils/useGetOrientation';
import useCartState from './useCartState';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';

const Cart = (props: any) => {
  const {colors} = useTheme();
  const styles = useStyles();
  const commonStyles = useCommonStyles();
  const orientation = useGetOrientation();
  const {cart, loading, setItemValid, isItemsValid} = useCartState();

  const renderItem = ({item, index}: any) => (
    <Item
      key={item.item_code}
      index={index}
      item={{...item, currency: cart?.cart.currency}}
      setItemValid={setItemValid}
    />
  );

  const disableCheckout =
    cart?.items.some(v => {
      return v.qty > v.in_stock_qty;
    }) || isItemsValid.includes(false);

  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.primary}}>
        <CommonHeader title="Cart" />
      </DynamicHeader>
      <OptimizedScene loading={loading}>
        <View style={[styles.container]}>
          <View style={[styles.innerContainer]}>
            <FlatList
              key={'cart-' + orientation}
              contentContainerStyle={commonStyles.scrollContent}
              data={cart?.items || []}
              keyExtractor={item => item.item_name}
              renderItem={renderItem}
              numColumns={orientation === 'LANDSCAPE' ? 2 : 1}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Image
                    source={require('@assets/images/empty_cart.gif')} // Correctly place the source prop here
                    style={styles.emptyImage} // Add a style for the image
                    resizeMode="contain" // Ensure the image scales properly
                    />
                  <Text style={styles.emptyText} maxFontSizeMultiplier={1}>
                    No Items in Cart
                  </Text>
                </View>
              }
            />
          </View>

          {/* Price Detail Card */}
          {cart?.cart?.items && cart?.cart?.items?.length > 0 && (
            <View style={styles.priceDetailContainer}>
              <View style={styles.priceDetailContainerItem}>
                <Text
                  maxFontSizeMultiplier={1}
                  style={[styles.priceText, styles.bold]}>
                  Total:
                </Text>
                <Text
                  maxFontSizeMultiplier={1}
                  style={[styles.priceText, styles.bold]}>
                  ₹{cart?.cart.rounded_total || '0'}
                </Text>
              </View>
              <Pressable
                disabled={disableCheckout}
                style={[
                  styles.btnContainer,
                  styles.btnStyle,
                  disableCheckout ? styles.disabledBtn : {},
                ]}
                android_ripple={{
                  radius: 20,
                  borderless: true,
                  color: colors.white,
                }}
                onPress={() => {
                  props.navigation.navigate(ROUTER.CHECKOUT);
                }}>
                <Text
                  maxFontSizeMultiplier={1}
                  style={[styles.btnTitle]}>
                  Proceed to Buy
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </OptimizedScene>
    </>
  );
};

export default Cart;