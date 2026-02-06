import React, { useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { setSortOrder, selectSortBy, selectSortOrder } from '@src/store/slices/productList';
import useStyles from './useSortStyles'; // We will create this next

const SORT_OPTIONS = [
  { label: 'Relevance', sortBy: 'relevance', sortOrder: 'desc' },
  { label: 'Price: Low to High', sortBy: 'price_list_rate', sortOrder: 'asc' },
  { label: 'Price: High to Low', sortBy: 'price_list_rate', sortOrder: 'desc' },
  { label: 'Newest First', sortBy: 'creation_timestamp', sortOrder: 'desc' },
];

interface SortModalProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

const SortModal = ({ visible, setVisible }: SortModalProps) => {
  const styles = useStyles();
  const dispatch = useAppDispatch();

  const currentSortBy = useAppSelector(selectSortBy);
  const currentSortOrder = useAppSelector(selectSortOrder);

  const activeLabel = SORT_OPTIONS.find(
    o => o.sortBy === currentSortBy && o.sortOrder === currentSortOrder
  )?.label || 'Sort';

  const handleSelectSort = (option: typeof SORT_OPTIONS[0]) => {
    dispatch(setSortOrder({ sortBy: option.sortBy, sortOrder: option.sortOrder as 'asc' | 'desc' }));
    setVisible(false);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => setVisible(false)}
    >
      <Pressable style={styles.modalBackdrop} onPress={() => setVisible(false)}>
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
  );
};

export default SortModal;
