import React, {useRef, useState} from 'react';
import {Text, View, Image, Pressable} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation, useTheme} from '@react-navigation/native';
import {useDebouncedCallback} from 'use-debounce';

import useStyles from './useStyles';

import Swipe from '@components/swipeActions';
import AnimatedListItem from '@components/animatedListItem';
import {RootStackParamList, ROUTER} from '@navigations/routes';
import getImagePath from '@src/utils/getPath';
import {addToCart} from '@src/store/slices/cart';
import {useAppDispatch} from '@src/store/hooks';
import NumericInput from '@src/components/numericInput';
import FadeInView from '@src/components/fadeIn';

const Item: React.FC<{
  item: any;
  index: number;
  setItemValid: (isValid: boolean, index: number) => void;
}> = ({index, item, setItemValid}) => {
  const {colors} = useTheme();
  const styles = useStyles();
  const {navigate} = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [qty, setQty] = useState(item.qty);
  const dispatch = useAppDispatch();
  const inputRef = useRef<TextInput>(null);
  const [showMsg, setShowMsg] = useState(false);

  const onChangeQty = async (v: number) => {
    setShowMsg(false);
    setQty(v || 0);
    const res = await dispatch(
      addToCart({
        item_code: item.item_code,
        qty: v,
        with_items: 1,
      }),
    );
    if (addToCart.rejected.match(res)) {
      setItemValid(false, index);
      setShowMsg(true);
    }
    if (addToCart.fulfilled.match(res)) {
      setItemValid(true, index);
    }
    inputRef.current?.setNativeProps({text: (v || 0).toString()});
    setQty(v);
  };

  const debouncedOnChangeQty = useDebouncedCallback(onChangeQty, 300);

  return (
    <AnimatedListItem index={index}>
      <Swipe
        itemStyle={[styles.item]}
        leftIcon={{
          type: 'material',
          name: 'delete-outline',
        }}
        rightIcon={{
          type: 'material',
          name: 'delete-outline',
        }}
        leftIconType="danger"
        rightIconType="danger"
        containerStyle={styles.swipeContainerStyle}
        leftAction={() => onChangeQty(0)}
        rightAction={() => onChangeQty(0)}
      >
        {/* Main Row */}
        <View style={styles.row}>
          {/* Left Column */}
          <View style={styles.leftColumn}>
            {/* Image Card */}
            <Pressable
              onPress={() =>
                navigate(ROUTER.PDP as keyof RootStackParamList, {
                  item_code: item.item_code,
                })
              }
              style={styles.imageCard}
            >
              <Image
                source={{uri: getImagePath(item.image)}}
                style={styles.imgStyle}
                resizeMethod="resize"
                resizeMode="contain"
              />
            </Pressable>
            {/* Numeric Input */}
            <View style={styles.numericInputContainer}>
              <NumericInput
                onChange={debouncedOnChangeQty}
                value={qty}
                totalWidth={70}
                totalHeight={20}
                minValue={1}
                editable={false}
                rounded
                textColor={colors.contentText}
                iconColor={colors.card}
                iconSize={18}
                rightButtonBackgroundColor={colors.cartBtn}
                leftButtonBackgroundColor={colors.cartBtn}
                inputStyle={styles.bw0}
                borderColor="transparent"
                ref={inputRef}
              />
            </View>
          </View>

          {/* Right Column */}
          <View style={styles.rightColumn}>
            <Text
              numberOfLines={2}
              ellipsizeMode="tail"
              maxFontSizeMultiplier={1}
              style={[styles.itemTitle]}
            >
              {item.item_name}
            </Text>
            <Text maxFontSizeMultiplier={1} style={[styles.subTitle]}>
              {item.brand}
            </Text>
            <View style={styles.priceContainer}>
                          <Text style={[styles.price]}>
                            ₹{item.rate}
                          </Text>
                          {item.price_list_rate && (
                            <Text style={[styles.strikedPrice]}>
                              ₹{item.price_list_rate}
                            </Text>
                          )}
                          {item.discount_percentage !== null && (
                            <Text style={styles.discount}>
                              {item.discount_percentage}% off
                            </Text>
                          )}
                        </View>
            {(qty > item.in_stock_qty || showMsg) && (
              <FadeInView>
                <Text style={styles.error}>
                  Quantity not available.
                </Text>
              </FadeInView>
            )}
          </View>
        </View>
      </Swipe>
    </AnimatedListItem>
  );
};

export default Item;