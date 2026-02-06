import React, { useState, useEffect } from 'react';
import { View, Text, Image, ActivityIndicator, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@react-navigation/native';
import ProductService from '@src/services/products.service';
import StarRating from '@src/components/starRating';
import useStyles from './useProductGridStyles';

// This component receives the minimal product object from the search result
interface ProductGridItemProps {
  item: {
    item_code: string;
    // We can pass other known details like brand/name to show them instantly
    item_name?: string;
    brand?: string;
  };
}

const ProductGridItem = ({ item }: ProductGridItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const [details, setDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlistToggle = () => {
      // Here you would typically dispatch a Redux action to update the wishlist on the backend
      console.log('Toggling wishlist for', item.item_code);
      setIsWishlisted(prev => !prev);
    };

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      try {
        const res: any = await ProductService.getProductDetails({ item_code: item.item_code });
        // Log the entire response to see its structure
  console.log(`Response for ${item.item_code}:`, JSON.stringify(res, null, 2));

        if (isMounted && res.status_code === 200) {
          setDetails(res.data);
        }
      } catch (error) {
        console.error(`Failed to fetch details for ${item.item_code}`, error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      isMounted = false;
    };
  }, [item.item_code]);

  // While loading, show a skeleton view
  if (isLoading) {
    return (
      <View style={styles.productItem}>
        <View style={styles.productImageSkeleton} />
        <View style={styles.textSkeleton} />
        <View style={styles.textSkeletonShort} />
      </View>
    );
  }

  // If details failed to load or are empty, show a fallback
  if (!details) {
    return (
      <View style={styles.productItem}>
        <View style={styles.productImage} />
        <Text style={styles.productName} numberOfLines={2}>{item.item_name || 'Product Name'}</Text>
        <Text style={styles.productBrand}>{item.brand || 'Brand'}</Text>
        <Text style={styles.errorText}>Unavailable</Text>
      </View>
    );
  }

  // Once loaded, show the full details
  return (
      <View style={styles.productItem}>
        {/* Container for Image and Wishlist Button */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: details.slideshow?.[0]?.image }}
            style={styles.productImage}
            resizeMode="cover"
          />
          <Pressable onPress={handleWishlistToggle} style={styles.wishlistButton}>
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={22} // Slightly smaller icon for the circle
              color={isWishlisted ? colors.notification : colors.text}
            />
          </Pressable>
        </View>

        {/* Star Rating */}
        <StarRating
          rating={details.product_info.rating || 0}
          total_reviews={details.product_info.total_reviews || 0}
        />

        {/* Product Name */}
        <Text style={styles.productName} numberOfLines={2}>
          {details.product_info.item_name}
        </Text>

        {/* New Offer and Price Layout */}
        <View style={styles.offerPriceContainer}>
          {details.product_info.price?.discount_percent > 0 && (
            <View style={styles.offerContainer}>
              <Ionicons name="arrow-down" style={styles.downArrowIcon} />
              <Text style={styles.offerPercent}>
                {details.product_info.price.discount_percent}%
              </Text>
            </View>
          )}
          {details.product_info.price?.formatted_mrp && (
            <Text style={styles.productMrp}>{details.product_info.price.formatted_mrp}</Text>
          )}
          {details.product_info.price?.formatted_price && (
            <Text style={styles.productPrice}>{details.product_info.price.formatted_price}</Text>
          )}
        </View>
      </View>
    );
  };

export default React.memo(ProductGridItem); // Memoize to prevent re-renders on scroll
