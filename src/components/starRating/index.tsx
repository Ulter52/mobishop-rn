import React from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@react-navigation/native';
import useStyles from './useStyles';

interface StarRatingProps {
  rating: number;
  total_reviews?: number; // Make total_reviews optional
  showReviewCount?: boolean; // Control visibility of the count
}

const StarRating = ({ rating, total_reviews, showReviewCount = true }: StarRatingProps) => {
    const { colors } = useTheme();
    const styles = useStyles();
    const totalStars = 5;



    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

    return (
        <View style={styles.ratingContainer}>
            {Array.from({ length: fullStars }).map((_, i) => (
                <Ionicons key={`full-${i}`} name="star" style={styles.starIcon} color={colors.notification} />
            ))}
            {halfStar && <Ionicons key="half" name="star-half-sharp" style={styles.starIcon} color={colors.notification} />}
            {Array.from({ length: emptyStars }).map((_, i) => (
                <Ionicons key={`empty-${i}`} name="star-outline" style={styles.starIcon} color={colors.border} />
            ))}
            {showReviewCount && total_reviews !== undefined && total_reviews > 0 && (
                <Text style={styles.reviewCount}>({total_reviews})</Text>
            )}
        </View>
    );
};

export default StarRating;
