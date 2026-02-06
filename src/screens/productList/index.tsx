import React from 'react';
import { SafeAreaView, View } from 'react-native';
import {useTheme} from '@react-navigation/native';
import CustomStatusBar from '@components/customStatusBar';
import Search from '@src/components/search';
import ProductListComponent from '@src/components/productList';
import useStyles from './useStyles'; // This screen has its own layout styles

const ProductListScreen = () => {
  const styles = useStyles();
  const {colors} = useTheme();

  return (
      <>
      <CustomStatusBar
        color={colors.primary}
      />
    <SafeAreaView style={styles.container}>
      {/* --- 2. Use the Search component in its PLP header mode --- */}
      <Search mode="plp-header" />


      {/* --- 3. The list component fills the remaining space --- */}
      <View style={styles.listContainer}>
        <ProductListComponent />
      </View>
    </SafeAreaView>
    </>
  );
};

export default ProductListScreen;
