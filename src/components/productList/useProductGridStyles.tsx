import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    productItem: {
      flex: 1,
      margin: ms(8),
      backgroundColor: colors.card,
    },
    // Container for the Image and Wishlist button
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
    },
    productImage: {
      width: '100%',
      height: '100%', // Make image fill the container
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.card,
    },
    wishlistButton: {
      position: 'absolute',
      top: ms(8),
      right: ms(8),
      backgroundColor: 'rgba(255, 255, 255, 0.7)', // Translucent white background
      borderRadius: ms(16), // Make it a circle
      width: ms(32),
      height: ms(32),
      justifyContent: 'center',
      alignItems: 'center',
    },
    productImageSkeleton: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.background,
    },
    textSkeleton: {
      marginTop: ms(8),
      height: ms(16),
      width: '90%',
      backgroundColor: colors.background,
      borderRadius: ms(4),
    },
    textSkeletonShort: {
      marginTop: ms(4),
      height: ms(12),
      width: '60%',
      backgroundColor: colors.background,
      borderRadius: ms(4),
    },
    productName: {
      fontSize: ms(14),
      fontFamily: 'Montserrat-SemiBold',
      color: colors.text,
      marginTop: ms(4),
      height: ms(40), // Reserve space for two lines
    },
    // New container for the entire offer/price line
    offerPriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: ms(4),
        flexWrap: 'wrap', // Allow wrapping on small devices
    },
    // Container for the discount percentage and icon
    offerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: ms(8),
        backgroundColor: 'green', // Use a background color for the pill
        paddingHorizontal: ms(6),
        paddingVertical: ms(2),
        borderRadius: ms(Values.BORDER_RADIUS),
    },
    downArrowIcon: {
        color: colors.white, // White icon on colored background
        fontSize: ms(14),
        marginRight: ms(2),
    },
    offerPercent: {
      fontSize: ms(12),
      fontFamily: 'Montserrat-Bold',
      color: colors.white, // White text on colored background
    },
    productMrp: {
      fontSize: ms(12),
      color: colors.text,
      textDecorationLine: 'line-through',
      marginRight: ms(8),
    },
    productPrice: {
      fontSize: ms(15),
      fontFamily: 'Montserrat-Bold',
      color: colors.text,
    },
    errorText: {
      fontSize: ms(12),
      color: colors.danger,
      marginTop: ms(4),
    },
  });
};

export default useStyles;
