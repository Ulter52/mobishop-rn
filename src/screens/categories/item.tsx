import React from 'react';
import {TouchableOpacity, Image, Text, View} from 'react-native';
import useStyles from './useStyles';
import getImagePath from '@src/utils/getPath';

interface Category {
  name: string;
  image: string | null;
  children?: Category[];
}

interface CategoryCardProps {
  category: Category;
  onSelect: (category: Category) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({category, onSelect}) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.card} onPress={() => onSelect(category)}>
      <Image
        source={{uri: category.image || 'https://via.placeholder.com/150'}}
        style={styles.cardImage}
        resizeMode="cover"
      />
      <Text style={styles.cardTitle}>{category.name}</Text>
    </TouchableOpacity>
  );
};


// --- NEW ProductCard COMPONENT ---

interface Product {
    item_name: string;
    image: string | null;
    // Add other product properties if needed
}

interface ProductCardProps {
    product: Product;
    onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
    const styles = useStyles();

    // A simple product card, you can add more details like price later
    return (
        <TouchableOpacity style={styles.card} onPress={() => onSelect(product)}>
            <Image
                source={{uri: getImagePath(product.website_image) || 'https://via.placeholder.com/150' }}
                style={styles.cardImage}
                resizeMode="cover"
            />
            <Text style={styles.cardTitle} numberOfLines={2}>{product.item_name}</Text>
        </TouchableOpacity>
    );
};
