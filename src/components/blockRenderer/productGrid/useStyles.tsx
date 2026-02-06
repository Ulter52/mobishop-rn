import { useTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();
  const { colors } = useTheme();

  return StyleSheet.create({
    productGridContainer: {
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden',
      elevation: ms(Values.ELEVATION),
    },

    // Title Card with Gradient
    titleCard: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: ms(Values.CONTAINER_MARGIN),
      paddingVertical: ms(Values.CONTAINER_PADDING) * 2,
      overflow: 'hidden',
      borderRadius: ms(Values.BORDER_RADIUS),
    },

    productGridTitle: {
      fontSize: ms(Values.XXL),
      fontWeight: 'bold',
      color: colors.text, // Default text color
    },

    arrowButton: {
      paddingLeft: ms(Values.CONTAINER_PADDING),
      fontSize: ms(Values.XXL)*2,
      color: colors.card,
    },

    // Styles for individual Product Cards in the grid
    productCard: {
      width: '30%', // Adjust to fit 3 items per row with small gaps
      alignItems: 'center',
      marginTop: ms(Values.CONTAINER_MARGIN *2),
      marginBottom:ms(Values.CONTAINER_MARGIN /2),
      marginHorizontal: ms(Values.CONTAINER_MARGIN / 2),
      borderRadius: ms(Values.BORDER_RADIUS),
      marginBottom: ms(12),
      overflow: 'hidden',
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.lightGrey,
    },
    productImage: {
      width: '100%',
      height: ms(Values.BANNER_HEIGHT), // Adjust height for product images
      borderRadius: ms(Values.BORDER_RADIUS / 2),
      marginBottom: ms(1),
      resizeMode: 'contain',
    },
    productLabelContainer: {
      width: '100%',
      minHeight: ms(Values.XXL_TEXT_HEIGHT),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      justifyContent: 'center',
      backgroundColor: 'transparent', // Ensure this stays transparent
    },
    productLabel: {
      fontSize: ms(Values.M),
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.text, // Text color for labels
    },

    mrpText: {
      fontSize: ms(Values.S),
      textDecorationLine: 'line-through',
      textAlign: 'center',
      color: colors.text, // Text color for labels
    },

    priceText: {
      fontSize: ms(Values.S),
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.text, // Text color for labels
    },
  });
};

export default useStyles;
