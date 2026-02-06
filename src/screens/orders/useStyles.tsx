import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions} from 'react-native';

import Values from '@config/values';
import useGetOrientation from '@utils/useGetOrientation';
import useScale from '@utils/useScale';

const useStyles = () => {
    const {ms} = useScale();
  const {colors} = useTheme();
  const {width} = useWindowDimensions();

  return StyleSheet.create({
    order: {
      width: '100%',
      paddingTop: ms(Values.CONTAINER_PADDING),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      marginBottom: ms(5),
      borderRadius: ms(5),
      backgroundColor: colors.card,
      elevation: 10,
      shadowColor: colors.shadowColor,
      shadowOffset: {
        width: 0,
        height: 2,
      },
    },
    orderTitleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: ms(Values.CONTAINER_MARGIN),
    },
    orderNumber: {
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      color: colors.contentText,
    },
    viewDetailText: {
      fontSize: ms(Values.L),
      color: colors.primary,
      textDecorationLine: 'underline',
    },
    imageContainer: {
      width: ms(60),
      height: ms(60),
      marginRight: ms(5),
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden',
      backgroundColor: colors.background,
    },
    productImage: {
      width: '100%',
      height: '100%',
    },
    badgeContainer: {
          position: 'absolute',
          top: ms(1),
          right: ms(1),
          backgroundColor: colors.badgeBackground,
          borderRadius: ms(Values.BORDER_RADIUS),
          width: ms(20),
          height: ms(20),
          justifyContent: 'center',
          alignItems: 'center',
        },
        badgeText: {
          fontSize: ms(Values.M),
          color: colors.white,
          fontWeight: 'bold',
        },
    orderFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: ms(5),
    },
    transactionDate: {
      fontSize: ms(Values.M),
      color: colors.contentText,
    },
    totalAmount: {
      fontSize: ms(Values.M),
      fontWeight: 'bold',
      color: colors.contentText,
    },
    status: {
      //backgroundColor: colors.secondary,
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    statusValue: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingVertical: ms(Values.CONTAINER_PADDING / 2),
      borderRadius: ms(Values.BORDER_RADIUS),
      alignSelf: 'center',
      fontFamily: 'Montserrat-Bold',
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      color: colors.white, // Text color is always white
      textTransform: 'capitalize',
    },
  });
};

export default useStyles;

