// D:/Project/AwesomeProject/src/components/homeHeaderContent/index.tsx
import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import { useAppSelector } from '@src/store/hooks';
import useStyles from './useHomeHeaderStyles';

const HomeHeaderContent = () => {
  const styles = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  // This logic for selecting the logo remains the same
  const remoteLogoUrl = useAppSelector(state => state.settings.theme?.header_image_url);
  const defaultLogo = require('@assets/images/logo.png');
  const logoSource = remoteLogoUrl ? { uri: remoteLogoUrl } : defaultLogo;

  return (
    <View style={styles.container}>
      <Image
        source={logoSource}
        style={styles.logo}
        resizeMode="contain"
      />
      <Pressable
        style={styles.searchBox}
        onPress={() => navigation.navigate(ROUTER.SEARCH_SCREEN)}
      >
        <Ionicons name="search" style={styles.searchIcon} />
        <Text style={styles.searchText}>Search for products...</Text>
      </Pressable>
    </View>
  );
};

export default HomeHeaderContent;
