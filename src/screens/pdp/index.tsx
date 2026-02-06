import React, {useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {useTheme} from '@react-navigation/native';
import Carousel from 'react-native-reanimated-carousel';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import useStyles from './useStyles';
import OptimizedScene from '@components/optimizedScene';
import useScale from '@utils/useScale';
import DynamicHeader from '@components/header';
import PDPHeaderContent from '@components/header/pdpHeaderContent';
import usePDPState from './usePDPState';
import {useAppDispatch} from '@src/store/hooks';
import {addToCart} from '@src/store/slices/cart';
import NumericInput from '@components/numericInput';
import authCheckOnAction from '@utils/authCheckOnAction';

const PDP: React.FC<any> = (props: any) => {
  const {colors} = useTheme();
  const styles = useStyles();
  const {ms} = useScale();
  const {width} = useWindowDimensions();
  const dispatch = useAppDispatch();

  const carouselRef = useRef<any>(null);
  const [activeImg, setActiveImg] = useState(0);
  const {product, productLoading, qty, setQty, addToCartLoading} = usePDPState(props);

  const instock = product?.product_info?.in_stock === 1;

  const addItemToCart = () =>
    authCheckOnAction(async () => {
      await dispatch(
        addToCart({
          item_code: product.product_info.item_code,
          qty: qty,
          with_items: 1,
        }),
      );
    });

  const renderHeader = () => (
    <>
      {/* 1. Image Section */}
      <View style={styles.pTop}>
        <View style={styles.pTopLeft}>
          <Carousel
            ref={carouselRef}
            loop
            autoPlay={true}
            autoPlayInterval={3000}
            width={width * 0.8}
            height={(width * 0.8 * 4) / 3}
            data={product?.slideshow || []}
            onSnapToItem={setActiveImg}
            renderItem={({item}: any) => (
              <Image source={{uri: item.image}} style={styles.cImg} resizeMode="contain" />
            )}
          />
        </View>

        <View style={styles.pTopRight}>
          <FlatList
            data={product?.slideshow || []}
            contentContainerStyle={styles.pTopRightContent}
            showsVerticalScrollIndicator={false}
            renderItem={({item, index}) => (
              <Pressable onPress={() => {
                  carouselRef.current?.scrollTo({index, animated: true});
                  setActiveImg(index);
              }}>
                <Image
                  source={{uri: item.image}}
                  style={[styles.pImg, activeImg === index && styles.activeImg]}
                  resizeMode="cover"
                />
              </Pressable>
            )}
          />
        </View>
      </View>

      {/* 2. Info Section */}
      <View style={styles.pDetailContainer}>
        <Text style={styles.pCategory}>{product?.product_info?.item_group}</Text>
        <Text style={styles.pTitle}>{product?.product_info?.item_name}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.pPrice}>{product?.product_info?.price?.formatted_price}</Text>
          {product?.product_info?.price?.formatted_mrp && (
            <Text style={styles.mrpPrice}>{product?.product_info?.price?.formatted_mrp}</Text>
          )}
          {product?.product_info?.price?.formatted_discount_percent && (
            <Text style={styles.offerPercent}>{product?.product_info?.price?.formatted_discount_percent} Off</Text>
          )}
        </View>

        {!instock && (
          <View style={styles.outOfStock}>
            <Ionicons name="warning" size={ms(18)} color={colors.white} />
            <Text style={styles.outOfStockText}>Currently Out of Stock</Text>
          </View>
        )}

        <Text style={styles.pDesc}>{product?.product_info.description}</Text>

        {/* ROOM FOR MORE: add Specification Tables or Review Summary here */}
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <DynamicHeader background={{type: 'solid', color: colors.primary}}>
        <PDPHeaderContent title="Product Details" />
      </DynamicHeader>

      <OptimizedScene loading={productLoading}>
        {!product ? <View /> : (
          <>
            <FlatList
              data={[]} // Future: Add reviews or related products data here
              ListHeaderComponent={renderHeader}
              style={styles.mainList}
              contentContainerStyle={styles.mainListContent}
              showsVerticalScrollIndicator={false}
            />

            {instock && (
              <View style={styles.linearGradient}>
                <NumericInput
                  onChange={setQty}
                  value={qty}
                  totalWidth={ms(110)}
                  totalHeight={ms(45)}
                  minValue={1}
                  rounded
                  textColor={colors.text}
                  iconColor={colors.secondary}
                  borderColor={colors.border}
                  showBorder={true}
                />
                <Pressable
                  style={styles.addToCartBtn}
                  onPress={addItemToCart}
                  disabled={addToCartLoading}
                >
                  {addToCartLoading ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <>
                      <MaterialIcons name="add-shopping-cart" size={ms(22)} color="#FFF" />
                      <Text style={styles.addToCartBtnText}> Add To Cart</Text>
                    </>
                  )}
                </Pressable>
              </View>
            )}
          </>
        )}
      </OptimizedScene>
    </View>
  );
};

export default PDP;
