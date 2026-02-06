import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Modal, Pressable, FlatList } from 'react-native';
import useStyles from './useFilterStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import {
  fetchProductsByFilter,
  selectAvailableProductFilters,
  selectSearchTerm,
  clearProductsAndResetPage,
} from '@src/store/slices/productList';
import { selectAppliedFilters } from '@src/store/slices/categories';

interface FilterProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

// Define the shape of the filter option items coming from our transformed state
type FilterOption = {
  original_label: string;
  display_value: string;
  count: number;
};

const Filter = ({ visible, setVisible }: FilterProps) => {
  const dispatch = useAppDispatch();
  const availableFilters = useAppSelector(selectAvailableProductFilters);
  const currentSearchTerm = useAppSelector(selectSearchTerm);
  const existingAppliedFilters = useAppSelector(selectAppliedFilters);
  const styles = useStyles();
  // This state will hold the user's selections.
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categoryKeys = Object.keys(availableFilters);

  // This useEffect hook is now corrected and robust
  useEffect(() => {
    if (visible) {
      // When the modal becomes visible, reset selections
      setSelectedFilters({});
      // And set the first available category as the active one
      if (categoryKeys.length > 0) {
        setSelectedCategory(categoryKeys[0]);
      } else {
        setSelectedCategory(null);
      }
    }
  }, [visible, JSON.stringify(categoryKeys)]); // stable dependency to prevent infinite loops

  const handleSelectFilter = (category: string, original_label: string) => {
    if (!category) return;
    setSelectedFilters(prev => {
      const currentSelection = prev[category] || [];
      const newSelection = currentSelection.includes(original_label)
        ? currentSelection.filter(label => label !== original_label)
        : [...currentSelection, original_label];

      const updated = { ...prev, [category]: newSelection };
      // If a category no longer has selections, remove it from the object to keep it clean
      if (updated[category].length === 0) {
        delete updated[category];
      }
      return updated;
    });
  };

  const handleApplyFilters = () => {
    // --- THIS IS THE FIX (PART 1) ---
    const apiFilters: Record<string, string[]> = {};
    // 1. Preserve existing category filter
    if (existingAppliedFilters.item_group) {
        apiFilters.item_group_tags = [existingAppliedFilters.item_group];
    }
    // 2. Add new attribute filters from the modal
    for (const category in selectedFilters) {
      const originalLabels = selectedFilters[category];
      const values = originalLabels.map(label => {
        const parts = label.split('_');
        return parts.length > 1 ? parts.slice(1).join('_') : parts[0];
      });
      apiFilters[category] = values;
    }

    const fetchParams = {
        search_term: currentSearchTerm,
        filters: apiFilters,
        page: 0 // <-- CRITICAL: Always reset to page 0 for a new filter set
    };

    // 3. CONSOLE LOG AS REQUESTED
    console.log('--- APPLYING FILTERS ---');
    console.log('Dispatching fetchProductsByFilter with params:', JSON.stringify(fetchParams, null, 2));
    console.log('-------------------------');

    // 4. Dispatch actions
    dispatch(clearProductsAndResetPage());
    dispatch(fetchProductsByFilter(fetchParams));
    setVisible(false);
  };


  const handleClearFilters = () => {
    // --- THIS IS THE FIX (PART 2) ---
    setSelectedFilters({});
    
    // 1. Construct a filter object that ONLY contains the original category filter, if any.
    const apiFilters: Record<string, any[]> = {};
    if (existingAppliedFilters.item_group) {
        apiFilters.item_group_tags = [existingAppliedFilters.item_group];
    }

    const fetchParams = {
        search_term: currentSearchTerm,
        filters: Object.keys(apiFilters).length > 0 ? apiFilters : undefined,
        page: 0 // <-- CRITICAL: Reset to page 0 to clear old results
    };

    // 2. CONSOLE LOG
    console.log('--- CLEARING FILTERS ---');
    console.log('Dispatching fetchProductsByFilter with params:', JSON.stringify(fetchParams, null, 2));
    console.log('------------------------');

    // 3. Dispatch actions
    dispatch(clearProductsAndResetPage());
    dispatch(fetchProductsByFilter(fetchParams));
    setVisible(false);
  };
  // --- END OF FIXES ---

  const renderCategory = useCallback(
    ({ item: category }: { item: string }) => {
      const isActive = category === selectedCategory;
      return (
        <Pressable
          style={[styles.categoryItem, isActive && styles.categoryItemSelected]}
          onPress={() => setSelectedCategory(category)}
        >
          <Text style={[styles.categoryText, isActive && styles.categoryTextSelected]}>
            {category}
          </Text>
        </Pressable>
      );
    },
    [selectedCategory, styles]
  );

  const renderOption = useCallback(
    ({ item }: { item: FilterOption }) => {
      if (!selectedCategory) return null;
      const isSelected = selectedFilters[selectedCategory]?.includes(item.original_label);

      return (
        <Pressable
          style={styles.optionContainer}
          onPress={() => handleSelectFilter(selectedCategory, item.original_label)}
        >
          <View style={isSelected ? styles.checkboxSelected : styles.checkbox} />
          <Text style={styles.optionText}>
            {item.display_value} ({item.count})
          </Text>
        </Pressable>
      );
    },
    [selectedCategory, selectedFilters, styles]
  );

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={() => setVisible(false)}>
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Filters</Text>
          <Pressable onPress={() => setVisible(false)}>
            <Text style={styles.closeButton}>Close</Text>
          </Pressable>
        </View>

        <View style={styles.contentContainer}>
          {/* Left Panel: Categories */}
          <View style={styles.leftPanel}>
            <FlatList
              data={categoryKeys}
              keyExtractor={item => item}
              renderItem={renderCategory}
              extraData={selectedCategory}
            />
          </View>

          {/* Right Panel: Filter options */}
          <View style={styles.rightPanel}>
            {selectedCategory && (
              <FlatList
                data={availableFilters[selectedCategory] || []}
                keyExtractor={item => item.original_label}
                renderItem={renderOption}
                extraData={selectedFilters[selectedCategory]} // Be specific for better re-renders
              />
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <Pressable style={styles.clearButton} onPress={handleClearFilters}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </Pressable>
          <Pressable style={styles.applyButton} onPress={handleApplyFilters}>
            <Text style={styles.applyButtonText}>Apply</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default Filter;
