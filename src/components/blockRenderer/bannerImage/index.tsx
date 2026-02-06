import React from 'react';
import { TouchableOpacity, Image, Alert, View } from 'react-native';
import useStyles from './useStyles';

export default function BannerImage({ values, onNavigate }: { values: any; onNavigate: (linkType: 'item_group' | 'item', linkData: string) => void; }) {
  const styles = useStyles();

  // Find the first image in the values object, regardless of number.
  const imageKey = Object.keys(values).find(key => key.startsWith('image_'));
  const imageUrl = imageKey ? values[imageKey] : null;

  // Determine the link data and type
  let linkData: string | undefined;
  let linkType: 'item_group' | 'item' | undefined;

  if (values.item_group) {
    linkData = values.item_group;
    linkType = 'item_group';
  } else if (values.item_1) {
    linkData = values.item_1;
    linkType = 'item';
  }

  // Don't render anything if there is no image.
  if (!imageUrl) {
    return null;
  }

  const handlePress = () => {
    if (linkData && linkType) {
      //Alert.alert('Banner Clicked', `Navigate to ${linkType}: ${linkData}`);
      onNavigate(linkType, linkData);
    }
  };

  return (
      <View style={styles.container}>
        <TouchableOpacity
              activeOpacity={0.6}
              onPress={handlePress}
              disabled={!linkData} // Disable press if there's no link data
            >
              <Image
                source={{ uri: imageUrl }}
                style={styles.image}
              />
            </TouchableOpacity>
      </View>

  );
}
