import React from 'react';
import { View, Image, Dimensions, TouchableOpacity } from 'react-native'; // 1. Remove Alert
import Carousel from 'react-native-reanimated-carousel';
import useStyles from './useStyles';

interface SlideItem {
  image: string;
  linkData?: string;
  linkType?: 'item_group' | 'item'; // 2. Standardize link types
}

// 3. Update component props to accept 'onNavigate'
interface HeroSliderProps {
  values: { [key: string]: any };
  onNavigate: (linkType: 'item_group' | 'item', linkData: string) => void;
}

const { width } = Dimensions.get('window');

export default function HeroSlider({ values, onNavigate }: HeroSliderProps) {
  const styles = useStyles();

  const slides: SlideItem[] = Object.keys(values)
    .filter(key => key.startsWith('slide_') && key.endsWith('_image'))
    .map(key => {
      const index = key.split('_')[1];
      const image = values[key];

      const categoryKey = `category_${index}`;
      const cardItemKey = `card_${index}_item`;
      // We will ignore 'brand' for now unless specified otherwise, focusing on the main navigation types.

      let linkData: string | undefined;
      let linkType: 'item_group' | 'item' | undefined;

      // 4. Map API link types to our standardized navigation types
      if (values[categoryKey]) {
        linkData = values[categoryKey];
        linkType = 'item_group'; // 'category' maps to 'item_group'
      } else if (values[cardItemKey]) {
        linkData = values[cardItemKey];
        linkType = 'item'; // 'card_item' maps to 'item'
      }

      return { image, linkData, linkType };
    })
    .filter(slide => slide.image && slide.linkData && slide.linkType); // Ensure slide is navigable

  if (slides.length === 0) {
    return null;
  }

  // 5. Update the press handler to use the onNavigate prop
  const handlePress = (item: SlideItem) => {
    // We've already filtered for valid linkData and linkType
    if (item.linkData && item.linkType) {
      onNavigate(item.linkType, item.linkData);
    }
  };

  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={width}
        height={200}
        autoPlay={true}
        data={slides}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handlePress(item)}
            disabled={!item.linkData}
          >
            <Image source={{ uri: item.image }} style={styles.heroSliderImage} />
          </TouchableOpacity>
        )}
        scrollAnimationDuration={1000}
      />
    </View>
  );
}
