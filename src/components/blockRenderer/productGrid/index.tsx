import React from 'react';import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useStyles from './useStyles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

// 1. Import the hook and the data type
import { useBlockEnrichment } from '../useBlockEnrichment';
import { WebsiteItem } from '@src/services/entity.service';

interface ProductGridProps {
  values: any;
  onNavigate: (linkType: 'item_group' | 'item', linkData: string) => void;
}

export default function ProductGrid({ values, onNavigate }: ProductGridProps) {
  const styles = useStyles();
  const { colors } = useTheme();

  // 2. Use the hook to get enriched data. replace all manual data parsing.
  const { data: enrichedProducts, isLoading } = useBlockEnrichment(values, 'product');

  // Extract other values from props as before
  const title = values.title || null;
  const itemGroup = values.item_group || null;
  const cardBgColor = values.bg_color || '#FFFFFF';
  const textBgColor = values.text_bg_color || null;
  const textColor = values.text_colour || null;

  const handleTitlePress = () => {
    if (itemGroup) {
      onNavigate('item_group', itemGroup);
    }
  };

  // 3. Render a loading indicator while data is being fetched.
  if (isLoading) {
    return (
      <View style={[styles.productGridContainer, { minHeight: 250, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // 4. Update renderGridItem to use the rich `WebsiteItem` data
  const renderGridItem = ({ item }: { item: WebsiteItem }) => {
    const fallbackImage = require('@assets/images/default_image.png');
    const dynamicLabelContainerStyle = textBgColor ? { backgroundColor: textBgColor } : {};
    const dynamicLabelStyle = textColor ? { color: textColor } : {};

    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => onNavigate('item', item.item_code)}
      >
        <Image
          source={item.image ? { uri: item.image } : fallbackImage}
          style={styles.productImage}
        />
        <View style={[styles.productLabelContainer, dynamicLabelContainerStyle]}>
          <Text style={[styles.productLabel, dynamicLabelStyle]} numberOfLines={1}>
            {item.item_name}
          </Text>
          {item.price?.formatted_mrp && (
             <Text style={[styles.mrpText, { color: textColor || colors.text }]}>{item.price.formatted_mrp}</Text>
          )}

          {item.price?.formatted_price && (
            <Text style={[styles.priceText, { color: textColor || colors.text }]}>{item.price.formatted_price}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={[cardBgColor, '#FFFFFF']}
      style={styles.productGridContainer}>
      {/* Title with optional clickable arrow (unchanged) */}
      {title && (
        <View style={[styles.titleCard, { backgroundColor: textBgColor }]}>
          <Text style={[styles.productGridTitle, { color: textColor || '#000' }]}>{title}</Text>
          {itemGroup && (
            <TouchableOpacity onPress={handleTitlePress} style={styles.arrowButton}>
              <Icon name="arrow-right-circle" style={styles.arrowButton} />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Grid now uses the enriched data */}
      <FlatList
        data={enrichedProducts.slice(0, 6)}
        renderItem={renderGridItem}
        keyExtractor={(item) => item.item_code}
        numColumns={3}
        scrollEnabled={false}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </LinearGradient>
  );
}
