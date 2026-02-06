import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import useStyles from './useStyles';
import { useTheme } from '@react-navigation/native';

// 1. Import the hook and data type
import { useBlockEnrichment } from '../useBlockEnrichment';
import { ItemGroup } from '@src/services/entity.service';

interface CategoryGridProps {
  values: any;
  onNavigate: (linkType: 'item_group', linkData: string) => void;
}

export default function CategoryGrid({ values, onNavigate }: CategoryGridProps) {
  const styles = useStyles();
  const { colors } = useTheme();

  // 2. Use the enrichment hook.
  // We specify 'category' as the type and 'Group_' as the custom prefix.
  const { data: enrichedCategories, isLoading } = useBlockEnrichment(values, 'category', 'Group_');

  // Static values from props (no change)
  const cardBgColor = values.bg_color || null;
  const textBgColor = values.text_bg_color || null;
  const textColor = values.text_colour || null;
  const gradientStartColor = cardBgColor || '#FFFFFF';
  const gradientEndColor = '#FFFFFF';

  // 3. Handle loading state
  if (isLoading) {
    return (
      <View style={[styles.gridContainer, { minHeight: 200, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // 4. Check if we have any data to render
  if (enrichedCategories.length === 0) {
    return null;
  }

  // Navigation handler remains the same
  const handlePress = (groupName: string) => {
    onNavigate('item_group', groupName);
  };

  // 5. Update renderGridItem to use the enriched data
  const renderGridItem = ({ item }: { item: ItemGroup }) => {
    const dynamicLabelContainerStyle = textBgColor ? { backgroundColor: textBgColor } : {};
    const dynamicLabelStyle = textColor ? { color: textColor } : {};

    return (
      <TouchableOpacity
        style={styles.itemCard}
        onPress={() => handlePress(item.name)}
      >
        <Image
          // Use the dynamic image from the API.
          source={item.image ? { uri: item.image } : require('@assets/images/default_image.png')}
          style={styles.gridImage}
        />
        <View style={[styles.gridLabelContainer, dynamicLabelContainerStyle]}>
          <Text style={[styles.gridLabel, dynamicLabelStyle]}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.gridContainer}>
      <LinearGradient
        colors={[gradientStartColor, gradientEndColor]}
        style={styles.gridContainerGradient}
      >
        {values.title && (
          <View style={[styles.titleCard, { backgroundColor: cardBgColor }]}>
            <Text style={[styles.gridTitle, { color: textColor || '#000' }]}>
              {values.title}
            </Text>
          </View>
        )}
        <FlatList
          // 6. Use the enriched data from the hook
          data={enrichedCategories.slice(0, 4)}
          renderItem={renderGridItem}
          keyExtractor={(item) => item.name}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ justifyContent: 'space-around' }}
        />
      </LinearGradient>
    </View>
  );
}
