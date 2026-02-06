import React from 'react';
import {Text, View, Image, Pressable, FlatList} from 'react-native';
import {useNavigation, useTheme} from '@react-navigation/native';

import useStyles from './useStyles';
import OptimizedScene from '@components/optimizedScene';
import AnimatedListItem from '@components/animatedListItem';
import useCommonStyles from '@config/useCommonStyles';
import Header from '@components/header';
import {ROUTER, RootStackParamList} from '@navigations/routes';
import useOrdersState from './useOrdersState';
import {StackNavigationProp} from '@react-navigation/stack';
import getImagePath from '@src/utils/getPath';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';


const Orders = (props: any) => {
  const {colors} = useTheme();
  const commonStyles = useCommonStyles(true);
  const styles = useStyles();
  const {orders, loading} = useOrdersState();
  const {navigate} = useNavigation<StackNavigationProp<RootStackParamList>>();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'To Pay':
      case 'To Bill':
        return colors.warning; // Typically an amber/orange color
      case 'To Deliver':
      case 'To Deliver and Bill':
        return colors.primary; // A blue/processing color
      case 'Completed':
        return colors.success; // A green color
      case 'Closed':
        return colors.grey; // A neutral/grey color
      default:
        return colors.text; // Default text color for any other status
    }
  };

  const renderItem = ({item}: {item: any; index: number}) => {
    const statusBackgroundColor = getStatusColor(item.status);
    return (
      <AnimatedListItem index={0}>
        <View style={styles.order}>
          <View style={styles.orderTitleContainer}>
            <Text maxFontSizeMultiplier={1} style={[styles.orderNumber]}>
              #{item.name}
            </Text>
            <Pressable
              onPress={() =>
                props.navigation.navigate(ROUTER.ORDER_DETAILS, {
                  orderId: item.name,
                })
              }>
              <Text maxFontSizeMultiplier={1} style={[styles.viewDetailText]}>
                View Details
              </Text>
            </Pressable>
          </View>

          {/* Horizontal Scrollable Image List */}
          <FlatList
            data={item.items}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(product) => product.item_code}
            renderItem={({item: product}) => {
              console.log('Product Details:', product);
              return (
                <View style={styles.imageContainer}>
                  {/* Product Image */}
                  {product.image && (
                    <Image
                      source={{uri: getImagePath(product.image)}}
                      style={styles.productImage}
                      resizeMode="cover"
                    />
                  )}
                  {/* Quantity Badge */}
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{product.qty}</Text>
                  </View>
                </View>
              );
            }}
          />

          {/* Transaction Date and Amount */}
          <View style={styles.orderFooter}>
            <Text style={styles.transactionDate}>
              Ordered on: {item.transaction_date}
            </Text>
            <Text style={styles.totalAmount}>
              Amount: {item.currency} {item.rounded_total}
            </Text>
          </View>
          <View style={styles.status}>
            <Text style={[styles.statusValue, { backgroundColor: statusBackgroundColor }]}>{item.status}</Text>
          </View>
        </View>

      </AnimatedListItem>
    );
  };

  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.primary}}>
        <CommonHeader title="My Orders" />
      </DynamicHeader>
      <OptimizedScene loading={loading}>
        <View style={[commonStyles.container]}>
          <FlatList
            contentContainerStyle={commonStyles.scrollContent}
            renderItem={renderItem}
            data={orders || []}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText} maxFontSizeMultiplier={1}>
                  No Orders Yet
                </Text>
              </View>
            }
          />
        </View>
      </OptimizedScene>
    </>
  );
};

export default Orders;