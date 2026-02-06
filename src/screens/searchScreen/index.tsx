import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import CustomStatusBar from '@components/customStatusBar';
import Search from '@src/components/search'; // The lightweight search component
import useStyles from './useStyles'; // This screen needs its own styles now
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import useDebounce from '@src/utils/useDebounce';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import {useTheme} from '@react-navigation/native';
import {
  fetchProductsByFilter,
  setSearchTerm,
  clearProductsAndResetPage,
} from '@src/store/slices/productList';
import {
  fetchSearchSuggestions,
  clearSuggestions,
  selectSearchSuggestions,
  selectSearchStatus,
} from '@src/store/slices/searchSlice';
import { selectSearchTerm } from '@src/store/slices/productList';
import { clearFilters } from '@src/store/slices/categories';

const SearchScreen = () => {
  const {colors} = useTheme();
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const { navigate } = useNavigation<StackNavigationProp<RootStackParamList>>();
  // ---  Select the globally stored search term ---
  const committedSearchTerm = useAppSelector(selectSearchTerm);

  // --- All the logic now lives here in the screen ---
  const [localQuery, setLocalQuery] = useState(committedSearchTerm || '');
  const debouncedSearchTerm = useDebounce(localQuery, 300);
  const suggestions = useAppSelector(selectSearchSuggestions);
  const suggestionsStatus = useAppSelector(selectSearchStatus);

  useEffect(() => {
    if (debouncedSearchTerm.length > 1) {
      dispatch(fetchSearchSuggestions(debouncedSearchTerm));
    } else {
      // When the user clears the search, we clear the suggestions
      dispatch(clearSuggestions());
    }
  }, [debouncedSearchTerm, dispatch]);

  // This function is called when a user submits a search
  const handleSearch = (searchTerm: string) => {
    const term = searchTerm.trim();
    if (!term) return;
    dispatch(clearProductsAndResetPage());
    dispatch(clearSuggestions());
    dispatch(clearFilters());
    // Dispatch the action to fetch products
    //dispatch(fetchProductsByFilter({ search_term: term }));
    dispatch(setSearchTerm(term));
    // Navigate to the Product List Page to show the results
    navigate(ROUTER.PLP);
  };

  const handleClear = () => {
    setLocalQuery('');
  };

  const renderContent = () => {
    // While typing and we have a query, show suggestions
    if (localQuery.length > 1) {
      return (
        <>
          {suggestionsStatus === 'loading' && <ActivityIndicator style={styles.loader} />}
          {suggestionsStatus === 'succeeded' && (
            <FlatList
              data={suggestions}
              keyExtractor={(item, index) => `${item}-${index}`}
              renderItem={({ item }) => (
                <Pressable style={styles.suggestionItem} onPress={() => handleSearch(item)}>
                  <Ionicons name="search-outline" style={styles.suggestionIcon} />
                  <Text style={styles.suggestionText}>{item}</Text>
                </Pressable>
              )}
              ListEmptyComponent={
                <View style={styles.suggestionItem}>
                  <Text style={styles.noSuggestionsText}>No suggestions found</Text>
                </View>
              }
            />
          )}
        </>
      );
    }

    // --- This is your scalable area! ---
    // When there is no query, show "Popular Searches" etc.
    return (
      <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderTitle}>Popular Searches</Text>
        {/* You can replace this with a FlatList fetching popular terms later */}
        <Pressable style={styles.popularItem} onPress={() => handleSearch('Laptop')}>
          <Text style={styles.popularText}>Laptop</Text>
        </Pressable>
        <Pressable style={styles.popularItem} onPress={() => handleSearch('Mobile')}>
          <Text style={styles.popularText}>Mobile</Text>
        </Pressable>
      </View>
    );
  };

  return (
      <>
      <CustomStatusBar
              color={colors.primary}
            />
    <SafeAreaView style={styles.container}>
      {/* Pass the state and functions down to the lightweight Search component */}
      <Search
        mode="search-screen"
        value={localQuery}
        onChangeText={setLocalQuery}
        onSearch={handleSearch}
        onClear={handleClear}
      />
      <View style={styles.contentContainer}>
        {renderContent()}
      </View>
    </SafeAreaView>
    </>
  );
};

export default SearchScreen;
