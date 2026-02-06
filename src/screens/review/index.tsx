import React, {useState} from 'react';
import {
  Text,
  View,
  Image,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {useNavigation, useTheme} from '@react-navigation/native';
import {Rating} from 'react-native-ratings'; // Import the Rating component
import useStyles from './useStyles';
import OptimizedScene from '@components/optimizedScene';
import AnimatedListItem from '@components/animatedListItem';
import useCommonStyles from '@config/useCommonStyles';
import {RootStackParamList} from '@navigations/routes';
import useOrdersState from './useOrdersState';
import {StackNavigationProp} from '@react-navigation/stack';
import getImagePath from '@src/utils/getPath';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';

const Reviews = (props: any) => {
    const {isAuthenticated, user} = useAppSelector(state => state.user);
  const {colors} = useTheme();
  const commonStyles = useCommonStyles(true);
  const styles = useStyles();
  const {loading, productsWithReviews, addReview} = useOrdersState();
  const {navigate} = useNavigation<StackNavigationProp<RootStackParamList>>();

  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [productRatings, setProductRatings] = useState<{
    [productId: string]: number;
  }>({});
  const [productReviews, setProductReviews] = useState<{
    [productId: string]: string;
  }>({});

  const toggleReviewSection = (productId: string) => {
    setExpandedProductId(expandedProductId === productId ? null : productId);
  };

  const handleRatingChange = (productId: string, rating: number) => {
    setProductRatings({...productRatings, [productId]: rating});
  };

  const handleReviewTextChange = (productId: string, text: string) => {
    setProductReviews({...productReviews, [productId]: text});
  };

  const submitReview = (productId: string) => {
    const rating = productRatings[productId] || 0;
    const reviewText = productReviews[productId] || '';
    addReview(productId, rating, reviewText);
    // Optionally, you can close the review section after submission
    setExpandedProductId(null);
  };

  const renderItem = ({item}: {item: any; index: number}) => {
    const isExpanded = expandedProductId === item.item_code;

    return (
      <AnimatedListItem index={0}>
        <View style={styles.container}>
          <View style={styles.productInfoContainer}>
            <View style={styles.imageContainer}>

                <Image
                  source={{uri: getImagePath(item.image)}}
                  style={styles.productImage}
                  resizeMode="cover"
                />

            </View>
            <View style={styles.productReview}>
                <Text style={styles.productName}>{item.item_code}</Text>
                <TouchableOpacity
                    style={styles.writeReviewButton}
                    onPress={() => toggleReviewSection(item.item_code)}>
                        <Text style={styles.writeReviewButtonText}>
                            {isExpanded ? 'Close Review' : 'Write Review'}
                         </Text>
                </TouchableOpacity>
            </View>

          </View>

          {isExpanded && (
            <View style={styles.reviewSection}>
              <Rating
                type="star"
                ratingCount={5}
                imageSize={30}
                showRating={false}
                startingValue={productRatings[item.item_code] || 0}
                onFinishRating={(rating) => handleRatingChange(item.item_code, rating)}
                style={styles.rating}
              />
              <TextInput
                style={styles.reviewInput}
                placeholder="Write your review here..."
                multiline={true}
                value={productReviews[item.item_code] || ''}
                onChangeText={(text) => handleReviewTextChange(item.item_code, text)}
              />
              <TouchableOpacity
                style={styles.saveButton}
                onPress={() => submitReview(item.item_code)}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </AnimatedListItem>
    );
  };

  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.primary}}>
        <CommonHeader title="My Reviews" />
      </DynamicHeader>
      <OptimizedScene loading={loading}>
        <View style={[commonStyles.container]}>
          <FlatList
            contentContainerStyle={commonStyles.scrollContent}
            renderItem={renderItem}
            data={productsWithReviews || []}
            keyExtractor={(item) => item.item_code}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText} maxFontSizeMultiplier={1}>
                  No Items to Review for {user?.email}
                </Text>
              </View>
            }
            // Ensures last item is fully visible
            contentInset={{ bottom: 20 }} // iOS only
            contentInsetAdjustmentBehavior="automatic"
          />
        </View>
      </OptimizedScene>
    </>
  );
};

export default Reviews;
