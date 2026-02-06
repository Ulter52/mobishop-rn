import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';

import Values from '@config/values';
import useGetOrientation from '@utils/useGetOrientation';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const {width} = useWindowDimensions();
  const orientation = useGetOrientation();

  return StyleSheet.create({
    container: {
      ...commonStyles.container,
      backgroundColor: colors.background,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: ms(Values.CONTAINER_PADDING),
      width: '100%',
    },
    leftColumn: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
    rightColumn: {
      flex: 2,
      paddingLeft: ms(Values.CONTAINER_PADDING),
      justifyContent: 'center',
    },
    imageCard: {
      width: ms(70),
      height: ms(70),
      resizeMode: 'contain',
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden',
    },
    numericInputContainer: {
      marginTop: ms(Values.TEXT_MARGIN),
      marginBottom: ms(Values.TEXT_MARGIN),
    },
    title: {
      paddingBottom: 0,
    },
    innerContainer: {
      backgroundColor: colors.background,

    },
    headText: {
      color: colors.pageHead,
    },
    imgStyle: {
      borderRadius: ms(Values.BORDER_RADIUS),
      height: orientation === 'LANDSCAPE' ? width * 0.125 : width * 0.25,
      width: orientation === 'LANDSCAPE' ? width * 0.125 : width * 0.25,
    },
    priceText: {
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Regular',
      color: colors.text,
    },
    priceAmount: {
      fontFamily: 'Montserrat-Bold',
    },
    priceItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: ms(Values.TEXT_MARGIN),
    },
    swipeContainerStyle: {
      width: '100%',
      marginBottom: ms(Values.CONTAINER_MARGIN),
      height: orientation === 'LANDSCAPE' ? width * 0.125 : width * 0.25,
    },
    animItem: {
      width: orientation === 'LANDSCAPE' ? '50%' : '100%',
      height: orientation === 'LANDSCAPE' ? width * 0.125 : width * 0.25,
      paddingHorizontal: ms(Values.CONTAINER_MARGIN),
      marginTop: ms(Values.CONTAINER_MARGIN),
    },
    item: {
      flexDirection: 'row',
      borderRadius: ms(Values.BORDER_RADIUS),
      width: '100%',
      alignSelf: 'center',
      overflow: 'hidden',
      height: orientation === 'LANDSCAPE' ? width * 0.125 : width * 0.25,
      backgroundColor: colors.card,
    },
    itemRight: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingTop: ms(Values.TEXT_PADDING),
      overflow: 'hidden',
      paddingBottom: ms(Values.TEXT_PADDING),
      justifyContent: 'space-between',
      flex: 1,
    },
    itemTitle: {
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-Bold',
      color: colors.contentText,
      marginRight: ms(Values.CONTAINER_PADDING),
    },
    subTitle: {
      fontSize: ms(Values.S),
      fontFamily: 'Montserrat-Regular',
      color: colors.contentText,
      marginRight: ms(Values.CONTAINER_PADDING),
    },
    tileBottom: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: ms(Values.TEXT_MARGIN),
    },
    price: {
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Bold',
      color: colors.secondary,
    },
    bw0: {
      borderWidth: 0,
    },
    priceDetailContainer: {
        position: 'absolute', // Position it absolutely
        bottom: 50,
        backgroundColor: colors.card, //'#fffa96',
        elevation:10,
        shadowColor: 'rgba(0,0,0, 0.5)',
        borderRadius: ms(Values.BORDER_RADIUS),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
         shadowOffset: { width: 0, height: -2 }, // Optional: Shadow offset for iOS
              shadowOpacity: 0.1, // Optional: Shadow opacity for iOS
              shadowRadius: 4, // Optional: Shadow radius for iOS
      marginTop: ms(10),
      width: '100%',
      alignSelf: 'center',
      padding: ms(Values.CONTAINER_PADDING),
    },
    priceDetailContainerItem: {
        flexDirection: 'row',
      alignItems: 'center',
      marginRight: ms(Values.TEXT_MARGIN),
    },
    bold: {fontWeight: 'bold'},
    btnContainer: {
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary,
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
    },
    btnTitle: {
      paddingHorizontal: ms(Values.TEXT_PADDING * 4),
      fontSize: ms(Values.XL),
      fontFamily: 'Montserrat-Regular',
      color: colors.white,
    },
    btnStyle: {
      borderRadius: ms(Values.BORDER_RADIUS),
      height: ms(Values.BUTTON_HEIGHT),
    },
    emptyContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingHorizontal: ms(Values.CONTAINER_PADDING),
        paddingVertical: ms(Values.CONTAINER_PADDING),
    },
    emptyText: {
      fontSize: ms(Values.L),
      color: colors.text,
      fontFamily: 'Montserrat-Regular',
    },
    emptyImage: {
        width: ms(300),
        height: ms(500),
        resizeMode:'contain',
    },

    error: {
      marginVertical: ms(2),
      fontFamily: 'Montserrat-Medium',
      fontSize: ms(Values.XS),
      lineHeight: ms(Values.XS + 2),
      color: colors.danger,
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
    },
    disabledBtn: {
      backgroundColor: colors.grey,
    },
priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: ms(Values.TEXT_MARGIN),
    },
    strikedPrice: {
      textDecorationLine: 'line-through',
      color: colors.grey,
      marginLeft: ms(Values.CONTAINER_PADDING),
    },
    discount: {
      color: colors.success,
      marginLeft: ms(Values.CONTAINER_PADDING),
      fontWeight: 'bold',
    },
  });
};

export default useStyles;
