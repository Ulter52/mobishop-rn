import React, {useState, useEffect, useCallback, useRef} from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useNavigation, useTheme} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

import useStyles from './useStyles';
import useCategoriesState from './useCategoriesState';
import {CategoryCard, ProductCard} from './item';
import {useAppDispatch} from '@src/store/hooks';
import {
  applyFilter,
  changeItemGroup,
  clearFilters,
} from '@src/store/slices/categories';
import {RootStackParamList, ROUTER} from '@navigations/routes';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';

const SIDEBAR_ITEM_HEIGHT = 100; // adjust if needed

const Categories = () => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const {navigate} =
    useNavigation<StackNavigationProp<RootStackParamList>>();
  const {colors} = useTheme();

  const {
    categories,
    loading,
    error,
    previewProducts,
    isProductLoading,
    fetchPreviewProducts,
  } = useCategoriesState();

  const sidebarRef = useRef<FlatList>(null);

  const [mainCategory, setMainCategory] = useState<any>(null);
  const [breadcrumb, setBreadcrumb] = useState<any[]>([]);
  const [currentCategories, setCurrentCategories] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  /* ----------------------------------
     INITIAL LOAD
  -----------------------------------*/
  useEffect(() => {
    if (!loading && categories.length > 0 && !mainCategory) {
      handleMainCategorySelect(categories[0]);
    }
  }, [categories, loading]);

  /* ----------------------------------
     AUTO SCROLL SIDEBAR
  -----------------------------------*/
  useEffect(() => {
    if (sidebarRef.current && selectedIndex >= 0) {
      sidebarRef.current.scrollToIndex({
        index: selectedIndex,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [selectedIndex]);

  /* ----------------------------------
     HANDLERS
  -----------------------------------*/
  const handleMainCategorySelect = async (category: any) => {
    const index = categories.findIndex(
      c => c.name === category.name,
    );

    setSelectedIndex(index);
    setMainCategory(category);
    setBreadcrumb([category]);
    fetchPreviewProducts(category);

    setCurrentCategories(category.children || []);
  };

  const handleBreadcrumbSelect = (index: number) => {
    const newBreadcrumb = breadcrumb.slice(0, index + 1);
    const selectedCategory = newBreadcrumb[index];

    const sidebarIndex = categories.findIndex(
      c => c.name === selectedCategory.name,
    );

    setSelectedIndex(sidebarIndex);
    setMainCategory(selectedCategory);
    setBreadcrumb(newBreadcrumb);
    fetchPreviewProducts(selectedCategory);
    setCurrentCategories(selectedCategory.children || []);
  };

  const handleSubCategorySelect = async (category: any) => {
    if (category.children?.length) {
      setBreadcrumb(prev => [...prev, category]);
      setCurrentCategories(category.children);
    } else {
      dispatch(clearFilters());

      const fullPath = [...breadcrumb, category];
      for (let i = 0; i < fullPath.length; i++) {
        await dispatch(
          changeItemGroup({
            item: fullPath[i],
            index: i,
            isSelected: true,
          }),
        );
      }

      dispatch(applyFilter());
      navigate(ROUTER.PLP as keyof RootStackParamList);
    }
  };

  const handleProductSelect = (product: any) => {
    navigate(ROUTER.PDP as keyof RootStackParamList, {
      item_code: product.item_code,
    });
  };

  const navigateToPLP = async (category: any) => {
    dispatch(clearFilters());

    await dispatch(
      changeItemGroup({
        item: category,
        index: 0,
        isSelected: true,
      }),
    );

    dispatch(applyFilter());
    navigate(ROUTER.PLP as keyof RootStackParamList);
  };

  /* ----------------------------------
     RENDERERS
  -----------------------------------*/
  const renderSidebarItem = useCallback(
    ({item}: {item: any}) => (
      <TouchableOpacity
        style={[
          styles.sectionButton,
          mainCategory?.name === item.name &&
            styles.selectedSection,
        ]}
        onPress={() => handleMainCategorySelect(item)}>
        <Image
          source={{
            uri: item.image || 'https://via.placeholder.com/70',
          }}
          style={styles.sectionImage}
        />
        <Text
          style={styles.sectionText}
          numberOfLines={2}>
          {item.name}
        </Text>
      </TouchableOpacity>
    ),
    [mainCategory],
  );

  const renderCategoryCard = useCallback(
    ({item}) => (
      <CategoryCard
        category={item}
        onSelect={handleSubCategorySelect}
      />
    ),
    [],
  );

  const renderProductCard = useCallback(
    ({item}) => (
      <ProductCard
        product={item}
        onSelect={handleProductSelect}
      />
    ),
    [],
  );

  const BreadcrumbHeader = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.breadcrumbContainer}>
      {breadcrumb.map((crumb, index) => (
        <View key={index} style={styles.breadcrumbItem}>
          <TouchableOpacity
            onPress={() => handleBreadcrumbSelect(index)}>
            <Text style={styles.breadcrumbText}>
              {crumb.name}
            </Text>
          </TouchableOpacity>
          {index < breadcrumb.length - 1 && (
            <Text style={styles.breadcrumbSeparator}>
              {' > '}
            </Text>
          )}
        </View>
      ))}
    </ScrollView>
  );

  const ViewAllFooter = () => (
    <TouchableOpacity
      style={styles.viewAllButton}
      onPress={() => navigateToPLP(mainCategory)}>
      <Text style={styles.viewAllText}>View All</Text>
    </TouchableOpacity>
  );

  /* ----------------------------------
     STATES
  -----------------------------------*/
  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{flex: 1, justifyContent: 'center'}}>
        <Text style={{color: 'red'}}>
          Failed to load categories.
        </Text>
      </View>
    );
  }

  const hasPreviewProducts =
    previewProducts && previewProducts.length > 0;

  /* ----------------------------------
     UI
  -----------------------------------*/
  return (
    <>
      <DynamicHeader
        background={{type: 'solid', color: colors.primary}}>
        <CommonHeader title="All Categories" />
      </DynamicHeader>

      <View style={styles.parentContainer}>
        {/* LEFT SIDEBAR */}
        <View style={styles.leftChildContainer}>
          <FlatList
            ref={sidebarRef}
            data={categories}
            renderItem={renderSidebarItem}
            keyExtractor={item => item.name}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.leftChildContent}
            getItemLayout={(_, index) => ({
              length: SIDEBAR_ITEM_HEIGHT,
              offset: SIDEBAR_ITEM_HEIGHT * index,
              index,
            })}
          />
        </View>

        {/* RIGHT CONTENT */}
        <View style={styles.rightChildContainer}>
          {isProductLoading ? (
            <ActivityIndicator size="large" />
          ) : (
            <FlatList
              data={
                hasPreviewProducts
                  ? previewProducts
                  : currentCategories.filter(
                      c => c.show_in_website === 1,
                    )
              }
              renderItem={
                hasPreviewProducts
                  ? renderProductCard
                  : renderCategoryCard
              }
              keyExtractor={item =>
                hasPreviewProducts
                  ? item.item_code
                  : item.name
              }
              numColumns={2}
              ListHeaderComponent={BreadcrumbHeader}
              ListFooterComponent={
                hasPreviewProducts ? ViewAllFooter : null
              }
              contentContainerStyle={styles.gridContainer}
              ListEmptyComponent={
                <Text style={styles.noChildrenText}>
                  This category is empty.
                </Text>
              }
            />
          )}
        </View>
      </View>
    </>
  );
};

export default Categories;
