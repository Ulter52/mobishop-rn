import React, { useState } from 'react';
import { Pressable, View, TextInput, Text, Image, } from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';
import { Badge } from 'react-native-elements';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StackNavigationProp } from '@react-navigation/stack';

import FilterModal from './filter';
import SortModal from './sort'; // Renamed import
import useStyles from './useStyles';
import useScale from '@utils/useScale';
import { useAppSelector } from '@src/store/hooks';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import { selectSearchTerm } from '@src/store/slices/productList';

type SearchMode = 'home' | 'search-screen' | 'plp-header';

type PropType = {
  mode: SearchMode;
  value?: string;
  onChangeText?: (text: string) => void;
  onSearch?: (text: string) => void;
  onClear?: () => void;
  logoSource?: any;
};

const Search = ({ mode, value, onChangeText, onSearch, onClear, logoSource }: PropType) => {
  const { colors } = useTheme();
  const styles = useStyles();
  const { ms } = useScale();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const committedSearchTerm = useAppSelector(selectSearchTerm);
  const { cart } = useAppSelector(s => s.cart); // Get cart for badge count

  const [isFilterVisible, setFilterVisible] = useState(false);
  const [isSortVisible, setSortVisible] = useState(false);
  const defaultLogo = require('@assets/images/logo.png');

  const renderContent = () => {
    switch (mode) {
      case 'home':
       return (
         <View style={styles.container}>
           {/* The brand image, now part of the component */}
           <Image
             source={logoSource || defaultLogo}
             style={styles.appLogo}
             resizeMode="contain"
           />
           {/* The pressable search box remains the same */}
           <Pressable
             style={styles.searchBox}
             onPress={() => navigation.navigate(ROUTER.SEARCH_SCREEN)}
           >
             <Ionicons name="search" style={styles.icon} />
             <Text style={styles.searchText}>Search for products...</Text>
           </Pressable>
         </View>
       );

      case 'plp-header':
        return (
          // Wrapper for both header and refinement bar
          <View style={styles.headerWrapper}>
            {/* 1. Header Bar */}
            <View style={styles.container}>
              <Pressable
                onPress={() => navigation.goBack()}
                style={styles.backButton}>
                <Ionicons name="arrow-back" color={colors.white} size={ms(22)} />
              </Pressable>
              <Pressable
                onPress={() => navigation.navigate(ROUTER.SEARCH_SCREEN)}
                style={styles.searchBox}>
                <Ionicons name="search" style={styles.icon} />
                <Text style={styles.searchText} numberOfLines={1}>
                  {committedSearchTerm}
                </Text>
              </Pressable>
              <Pressable
                style={styles.cartButton}
                onPress={() => navigation.navigate(ROUTER.CART)}>
                <Ionicons name="cart-outline" style={styles.cartIcon} />
                {cart?.items?.length > 0 && (
                   <Badge
                     status="error"
                     value={cart.items.length}
                     containerStyle={styles.badgeContainer}
                   />
                )}
              </Pressable>
            </View>
            
            {/* 2. Refinement Bar */}
            <View style={styles.refinementBar}>
                {/* Sort Button */}
                <Pressable style={styles.refinementButton} onPress={() => setSortVisible(true)}>
                    <MaterialCommunityIcons name="sort" style={styles.refinementButtonIcon} />
                    <Text style={styles.refinementButtonText}>Sort</Text>
                </Pressable>
                
                <View style={styles.verticalDivider} />

                {/* Filter Button */}
                <Pressable style={styles.refinementButton} onPress={() => setFilterVisible(true)}>
                    <MaterialIcons name="tune" style={styles.refinementButtonIcon} />
                    <Text style={styles.refinementButtonText}>Filter</Text>
                </Pressable>
            </View>

            {/* Modals are now controlled here */}
            <FilterModal visible={isFilterVisible} setVisible={setFilterVisible} />
            <SortModal visible={isSortVisible} setVisible={setSortVisible} />
          </View>
        );

      case 'search-screen':
        return (
          <View style={styles.container}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.backButton}>
              <Ionicons name="arrow-back" color={colors.white} size={ms(22)} />
            </Pressable>
            <View style={styles.searchBox}>
              <Ionicons name="search" style={styles.icon} />
              <TextInput
                placeholder="Search for products..."
                style={styles.searchInput}
                placeholderTextColor={colors.text}
                returnKeyType="search"
                value={value}
                onChangeText={onChangeText}
                onSubmitEditing={e => onSearch && onSearch(e.nativeEvent.text)}
                autoFocus={true}
              />
              {!!value && (
                <Pressable onPress={onClear}>
                  <Ionicons name="close" style={styles.icon} />
                </Pressable>
              )}
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return renderContent();
};

export default Search;
