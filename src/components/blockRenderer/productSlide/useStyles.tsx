import { useTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();
  const { colors } = useTheme();

  return StyleSheet.create({
    productSlideContainer: {
      marginVertical: ms(Values.CONTAINER_MARGIN),
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden',
      elevation: ms(Values.ELEVATION),
    },
    productSlideHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      marginVertical: ms(Values.CONTAINER_PADDING),
      elevation: ms(Values.ELEVATION),
    },
    productSlideTitle: {
      fontSize: ms(Values.XXL),
      fontWeight: 'bold',
    },
    productSlideTitleImage: {
      width: ms(30),
      height: ms(30),
      marginRight: ms(10),
    },
    productSlideCard: {
      flex: 1,
      width: ms(90),
      backgroundColor: colors.card,
      borderRadius: ms(Values.BORDER_RADIUS),
      marginHorizontal: ms(Values.CONTAINER_MARGIN) / 2,  // Adjusted margin for tighter spacing
      marginVertical: ms(Values.CONTAINER_MARGIN),
      overflow: 'hidden',
    },

    productSlideImage: {
      width: '100%',
      height: ms(90),
    },
    productSlideLabel: {
      padding: ms(Values.CONTAINER_PADDING/2),
      borderBottomLeftRadius: ms(Values.BORDER_RADIUS),
      borderBottomRightRadius: ms(Values.BORDER_RADIUS),
      minHeight: ms(Values.XL_TEXT_HEIGHT),
      overflow: 'hidden',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    productSlideLabelText: {
      fontSize: ms(Values.S),
      fontWeight: 'bold',
      textAlign: 'center',
    },

    productSlideListContainer: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING / 2),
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
