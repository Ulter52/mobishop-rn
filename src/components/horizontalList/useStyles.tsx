import {useTheme} from '@react-navigation/native';
import {DimensionValue, StyleSheet, useWindowDimensions} from 'react-native';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {colors} = useTheme();
  const {width} = useWindowDimensions();
  const {ms} = useScale();

  return StyleSheet.create({
    listContainer: {
      marginTop: ms(Values.CONTAINER_MARGIN),
      width: '100%',
      alignSelf: 'center',

    },
    listTitleContainer: {
      flexDirection: 'row',
      marginBottom: ms(Values.TEXT_MARGIN),
      justifyContent: 'space-between',
      width: Values.CONTAINER_WIDTH as DimensionValue,
      alignSelf: 'center',
      backgroundColor:colors.black,
    },
    listTitle: {
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Bold',
      color: colors.white,
      fontWeight: 'bold',
      paddingLeft: ms(Values.CONTAINER_PADDING),
    },
    viewAll: {
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-Regular',
      textDecorationLine: 'underline',
      color: colors.text,
    },
    listContentContainer: {
      paddingVertical: ms(Values.CONTAINER_PADDING),
      alignItems: 'center',
      paddingRight: ms(Values.CONTAINER_PADDING),
    },

    listItem: {
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      flexDirection: 'column',
      overflow: 'hidden',
      borderRadius: ms(Values.BORDER_RADIUS),
      width: width * 0.4,
      maxWidth: ms(150),
      height: ms(200),
      backgroundColor: '#D4FAA3',
      elevation: ms(Values.ELEVATION),
    },
    itemImg: {
      borderRadius: ms(Values.BORDER_RADIUS),
      height: width * 0.4,
      width: width * 0.4,
      maxWidth: ms(150),
      maxHeight: ms(150),
      overflow: 'hidden',
    },
    content: {
      flex: 1,
      backgroundColor: colors.black,
    },
    itemTitle: {
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      fontFamily: 'Montserrat-SemiBold',
      color: colors.white,
    },
    formatedItemPrice: {
      fontSize: ms(Values.M),
      fontWeight: 'bold',
      fontFamily: 'Montserrat-SemiBold',
      color: colors.white,
    },
    strikeThrough: {
        textDecorationLine: 'line-through',
        color: colors.grey,
        fontSize: ms(Values.M),
        fontFamily: 'Montserrat-SemiBold',
    },
    discount: {
        color: colors.success,
        fontSize: ms(Values.XL),
        fontFamily: 'Montserrat-SemiBold',
        },
  });
};

export default useStyles;
