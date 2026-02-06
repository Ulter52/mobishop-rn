import { useNavigation, useTheme } from '@react-navigation/native'; // 1. Import useNavigation
import React, { useCallback, memo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  Image,
  RefreshControl,
  Pressable,
} from 'react-native';
import Search from '@components/search';
import OptimizedScene from '@components/optimizedScene';
import BlockRenderer from '@components/blockRenderer';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { changeItemGroup, clearFilters, applyFilter } from '@src/store/slices/categories';
import useStyles from './useStyles';
import useHomeState from './useHomeState';
import { clearSearchTerm, clearProductsAndResetPage } from '@src/store/slices/productList'; // --- THIS IS THE FIX ---
import { ROUTER } from '@src/navigations/routes';
import DynamicHeader from '@components/header';
import HomeHeaderContent from '@components/header/homeHeaderContent';
import useScale from '@utils/useScale';
import { selectSettings } from '@src/store/slices/settings.slice.ts'

const MemoizedBlockRenderer = memo(BlockRenderer);
//the navigation prop type
type NavigationProp = {
  navigate: (screen: string, params: any) => void;
};

const Home = () => {
  const { ms } = useScale(); // Assuming you have useScale available
  const styles = useStyles();
  const { colors } = useTheme();
  const { blocks, loading, refresh } = useHomeState();
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  //header background
  const settings = useAppSelector((state) => state.settings.settings);
  const fallbackGradientBackground = {
    type: 'gradient',
    colors: [colors.primary, colors.secondary], // A vibrant sunset gradient
  };
  const headerBackground = settings?.headerBackground ?? fallbackGradientBackground;

  // Create navigation handler
  const handleNavigation = useCallback(async (linkType: 'item_group' | 'item', linkData: string) => {

    if (linkType === 'item_group') {
      dispatch(clearProductsAndResetPage());
      dispatch(clearFilters());
      dispatch(clearSearchTerm());

      const categoryToFilter = { name: linkData, route: linkData };
            await dispatch(
                changeItemGroup({
                    item: categoryToFilter,
                    index: 0,
                    isSelected: true,
                }),
            );
            dispatch(applyFilter());

            // 3. Navigate AFTER the state is prepared.
            navigation.navigate(ROUTER.PLP, {}); // Params are now in Redux, no need to pass them here

    } else if (linkType === 'item') {
      navigation.navigate(ROUTER.PDP, { item_code: linkData });
    }
  }, [navigation, dispatch]);

  const renderBlock = useCallback(
    ({ item }) => <MemoizedBlockRenderer block={item} onNavigate={handleNavigation} />,
    [handleNavigation]
  );

  const keyExtractor = useCallback(
    (item, index) => `${item.type}-${item.name}-${index}`,
    []
  );


  return (
    <>
      <OptimizedScene>
        <View style={styles.container}>
        <DynamicHeader
                  background={headerBackground}
                  height={ms(60)}
                  paddingBottom={ms(20)}
                >
               {/* <Search mode='home' />*/}
                  <HomeHeaderContent />
                </DynamicHeader>
          {loading && !blocks.length ? (
            <View style={styles.centered}>
              <ActivityIndicator />
            </View>
          ) : (
            <FlatList
              data={blocks}
              renderItem={renderBlock}
              keyExtractor={keyExtractor}
              //ListHeaderComponent={ListHeader}
              //stickyHeaderIndices={[0]}
              contentContainerStyle={styles.scrollContent}
              refreshControl={
                <RefreshControl refreshing={loading} onRefresh={refresh} />
              }
              initialNumToRender={5}
              maxToRenderPerBatch={5}
              windowSize={11}
              removeClippedSubviews={true}
            />
          )}
        </View>
      </OptimizedScene>
    </>
  );
};

export default Home;
