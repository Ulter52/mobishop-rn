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
    container: {
      width: '100%',
      paddingVertical: ms(Values.CONTAINER_PADDING),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingBottom: ms(Values.CONTAINER_PADDING),
      marginBottom: ms(Values.CONTAINER_MARGIN/2),
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.card,
      elevation: 10,
      shadowColor: colors.shadowColor,
      shadowOffset: {
        width: 0,
        height: 2,
      },
    },
    productInfoContainer: {
        flexDirection: 'row',
    },
    productReview: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    productName: {
        fontSize: ms(Values.L),
        fontFamily: 'Montserrat-Bold',
        fontWeight: 'bold',
        color: colors.contentText,
        marginLeft: ms(Values.CONTAINER_MARGIN),
    },
    imageContainer: {
      width: ms(65),
      height: ms(65),
      marginRight: ms(5),
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden',
      backgroundColor: colors.background,
    },
    productImage: {
       width: '100%',
       height: '100%',
    },
    writeReviewButton: {
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: ms(Values.CONTAINER_MARGIN),
     },
    saveButton: {
        alignItems: 'center',
    },
    saveButtonText: {
        color: colors.white,
       backgroundColor: colors.secondary,
        paddingHorizontal: ms(Values.CONTAINER_PADDING * 2),
        paddingVertical: ms(Values.CONTAINER_PADDING * 0.4),
        borderRadius: ms(Values.BORDER_RADIUS),
        fontSize: ms(Values.M),
        fontFamily: 'Montserrat-Bold',
        fontWeight: 'bold',
        alignItems: 'center',
        textAlign: 'center',
    },
    reviewSection: {
        marginTop: ms(Values.CONTAINER_MARGIN),
    },

  });
};

export default useStyles;

