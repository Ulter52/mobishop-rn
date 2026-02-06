import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import useStyles from './useStyles';

// 1. Import the hook and the ItemGroup type
import { useBlockEnrichment } from '../useBlockEnrichment';
import { ItemGroup } from '@src/services/entity.service';

interface CategorySlideProps {
  values: any;
  onNavigate: (linkType: 'item_group', linkData: string) => void;
}

export default function CategorySlide({ values, onNavigate }: CategorySlideProps) {
  const styles = useStyles();

  // 2. Use the enrichment hook as planned to get the full category data
  const { data: enrichedCategories, isLoading } = useBlockEnrichment(values, 'category');

  // 3. Keep the original parsing logic, but ONLY to create a map of manual image overrides
  const manualImageMap = new Map<string, string>();
  Object.keys(values)
    .filter((key) => key.startsWith('category_'))
    .forEach((key) => {
      const categoryName = values[key];
      const index = key.split('_')[1];
      const imageKey = `image_${index}`;
      if (values[imageKey]) {
        manualImageMap.set(categoryName, values[imageKey]);
      }
    });

  // 4. Show a loading indicator while fetching
  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', height: 150 }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (enrichedCategories.length === 0) {
    return null;
  }

  // Navigation handler remains the same
  const handleCategoryPress = (categoryName: string) => {
    onNavigate('item_group', categoryName);
  };

  // 5. Refactor renderItem to combine the data
  const renderItem = ({ item: enrichedItem }: { item: ItemGroup }) => {
    // Check if there is a manual image for this category name
    const manualImage = manualImageMap.get(enrichedItem.name);

    // Use the manual image if it exists, otherwise use the enriched image from the API
    const finalImage = manualImage || enrichedItem.image;

    return (
      <TouchableOpacity style={styles.card} onPress={() => handleCategoryPress(enrichedItem.name)}>
        <Image
          source={
            finalImage
              ? { uri: finalImage }
              : require('@assets/images/default_image.png')
          }
          style={styles.image}
          resizeMode="cover"
        />
        {/* The title always comes from the enriched data, which is the source of truth */}
        <Text style={styles.label} numberOfLines={2}>{enrichedItem.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {values.title && <Text style={styles.mainTitle}>{values.title}</Text>}
      <FlatList
        data={enrichedCategories}
        keyExtractor={(item) => item.name}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        contentContainerStyle={styles.listContentContainer}
      />
    </View>
  );
}
