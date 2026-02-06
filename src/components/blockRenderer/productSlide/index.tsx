import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useStyles from './useStyles';
import LinearGradient from 'react-native-linear-gradient';

// 1. Import the hook and the data type, just like in ProductGrid
import { useBlockEnrichment } from '../useBlockEnrichment';
import { WebsiteItem } from '@src/services/entity.service';

// 2. Update component props (no change needed here, it's already correct)
interface ProductSlideProps {
  values: any;
  onNavigate: (linkType: 'item', linkData: string) => void;
}

export default function ProductSlide({ values, onNavigate }: ProductSlideProps) {
  const styles = useStyles();
  const { colors } = useTheme();

  // 3. Use the hook to get enriched data. This replaces all manual data parsing.
  const { data: enrichedProducts, isLoading } = useBlockEnrichment(values, 'product');


  // Gradient background, title, and text colors (no change)
  const title = values.title || null;
  const titleImage = values.title_image || null;
  const gradientColor1 = values.bg_color_1 || colors.primary;
  const gradientColor2 = values.bg_color_2 || '#FFFFFF';
  const textColor = values.text_color_1 || '#FFFFFF';

  // 4. Handle the loading state
  if (isLoading) {
    // Return a loading indicator that matches the component's style
    return (
      <LinearGradient colors={[gradientColor1, gradientColor2]} style={[styles.productSlideContainer, { justifyContent: 'center', height: 250 }]}>
        <ActivityIndicator color={textColor} size="large" />
      </LinearGradient>
    );
  }

  if (enrichedProducts.length === 0) {
    return null;
  }

  // 5. Update the render function to use the rich `WebsiteItem` data
  const renderSlideItem = ({ item }: { item: WebsiteItem }) => {
    return (
      // The onPress handler now uses the correct item_code from the enriched data
      <TouchableOpacity onPress={() => onNavigate('item', item.item_code)}>
        <View style={styles.productSlideCard}>
          <View style={styles.productSlideContent}>
            <Image
              // Use the image from the enriched data
              source={item.image ? { uri: item.image } : require('@assets/images/default_image.png')}
              style={styles.productSlideImage}
              resizeMode="cover"
            />
            <View style={[styles.productSlideLabel, { backgroundColor: gradientColor1 }]}>
              {/* Use the item_name from the enriched data */}
              <Text style={[styles.productSlideLabelText, { color: textColor }]} numberOfLines={1}>
                {item.item_name}
              </Text>
              {item.price?.formatted_mrp && (
                <Text style={[styles.mrpText, { color: textColor}]}>{item.price.formatted_mrp}</Text>
              )}
              {item.price?.formatted_price && (
                <Text style={[styles.priceText, { color: textColor}]}>{item.price.formatted_price}</Text>
               )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient colors={[gradientColor1, gradientColor2]} style={styles.productSlideContainer}>
      {title && (
        <View style={styles.productSlideHeader}>
          {titleImage && <Image source={{ uri: titleImage }} style={styles.productSlideTitleImage} />}
          <Text style={[styles.productSlideTitle, { color: textColor }]}>{title}</Text>
        </View>
      )}
      <FlatList
        // Use the new `enrichedProducts` array as the data source
        data={enrichedProducts}
        renderItem={renderSlideItem}
        // The key extractor remains the same
        keyExtractor={(item) => item.item_code}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.productSlideListContainer}
      />
    </LinearGradient>
  );
}
