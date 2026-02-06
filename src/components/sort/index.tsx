import React, { useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { setSortOrder, selectSortBy, selectSortOrder } from '@src/store/slices/productList';
import useStyles from './useStyles';

const SORT_OPTIONS = [
  { label: 'Relevance', sortBy: 'relevance', sortOrder: 'desc' },
  { label: 'Price: Low to High', sortBy: 'price_list_rate', sortOrder: 'asc' },
  { label: 'Price: High to Low', sortBy: 'price_list_rate', sortOrder: 'desc' },
  { label: 'Newest First', sortBy: 'creation_timestamp', sortOrder: 'desc' },
];

const Sort = () => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const [modalVisible, setModalVisible] = useState(false);

  const currentSortBy = useAppSelector(selectSortBy);
  const currentSortOrder = useAppSelector(selectSortOrder);

  const handleSelectSort = (option: typeof SORT_OPTIONS[0]) => {
    dispatch(setSortOrder({ sortBy: option.sortBy, sortOrder: option.sortOrder as 'asc' | 'desc' }));
    setModalVisible(false);
  };

  const activeLabel = SORT_OPTIONS.find(
    o => o.sortBy === currentSortBy && o.sortOrder === currentSortOrder
  )?.label || 'Sort';


  return (
    <>
      <View style={styles.outerContainer}>
        {/* Left Card*/}
        <Pressable style={[styles.card, styles.sortButton]} onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="sort" style={styles.icon} />
          <Text style={styles.text}>Sort</Text>
        </Pressable>
        {/* Right Card*/}
        <Pressable style={[styles.card, styles.sortDisplay]} onPress={() => setModalVisible(true)}>
            <Text style={styles.text} numberOfLines={1}>{activeLabel}</Text>
        </Pressable>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {SORT_OPTIONS.map(option => (
              <Pressable
                key={option.label}
                style={styles.optionItem}
                onPress={() => handleSelectSort(option)}
              >
                <Text style={styles.optionText}>{option.label}</Text>
                {activeLabel === option.label && (
                  <Ionicons name="checkmark-circle" style={styles.checkmarkIcon} />
                )}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export default Sort;
