import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions, Platform} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const {width} = useWindowDimensions();

  return StyleSheet.create({
    container: {
      ...commonStyles.container,
      backgroundColor: colors.background,
    },
    mainList: {
      flex: 1,
      marginHorizontal: ms(Values.CONTAINER_PADDING),
    },
    mainListContent: {
      paddingBottom: ms(100), // Space for sticky footer
    },
    // Top Section (Images)
    pTop: {
      width: '100%',
      flexDirection: 'row',
      backgroundColor: colors.background,
    },
    pTopLeft: {
      width: width * 0.8,
      aspectRatio: 3 / 4, // Professional photo ratio
      backgroundColor: colors.lightGrey,
      borderRadius: ms(Values.BORDER_RADIUS *2),
    },
    cImg: {
      width: '100%',
      height: '100%',

    },
    pTopRight: {
      width: width * 0.2,
      paddingHorizontal: ms(Values.CONTAINER_PADDING/2),
    },
    pTopRightContent: {
      alignItems: 'center',
    },
    pImg: {
      width: ms(50),
      height: ms(50),
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.white,
    },
    activeImg: {
      borderWidth: ms(2),
      borderColor: colors.secondary,
    },
    // Detail Sections
    pDetailContainer: {
      padding: ms(Values.CONTAINER_PADDING),
    },
    pCategory: {
      color: colors.text,
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-Medium',
      textTransform: 'uppercase',
      opacity: 0.6,
      marginBottom: ms(5),
    },
    pTitle: {
      color: colors.pageHead,
      fontSize: ms(Values.PAGE_HEAD),
      fontFamily: 'Montserrat-Bold',
      marginBottom: ms(10),
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: ms(15),
    },
    pPrice: {
      color: colors.offerText,
      fontWeight: 'bold',
      fontSize: ms(Values.XXL),
      fontFamily: 'Montserrat-Bold',
    },
    mrpPrice: {
      color: colors.strikeText,
      fontSize: ms(Values.L),
      textDecorationLine: 'line-through',
      marginLeft: ms(10),
      opacity: 0.5,
    },
    offerPercent: {
      color: colors.discountText,
      backgroundColor: colors.discountBackground,
      paddingHorizontal: ms(Values.CONTAINER_PADDING/2),
      paddingVertical: ms(Values.CONTAINER_PADDING/2),
      borderRadius: ms(Values.BORDER_RADIUS),
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      fontFamily: 'Montserrat-Bold',
      marginLeft: ms(10),
    },
    pDesc: {
      color: colors.text,
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-Regular',
      lineHeight: ms(22),
    },
    // Sticky Footer
    linearGradient: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      padding: ms(15),
      paddingBottom: Platform.OS === 'ios' ? ms(30) : ms(15),
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderColor: colors.border,
      elevation: 5,
    },
    addToCartBtn: {
      flex: 1,
      height: ms(50),
      backgroundColor: colors.primary,
      borderRadius: ms(Values.BORDER_RADIUS),
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: ms(15),
      flexDirection: 'row',
    },
    addToCartBtnText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: ms(Values.XL),
      fontFamily: 'Montserrat-Bold',
    },
    outOfStock: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.danger,
      padding: ms(10),
      borderRadius: ms(8),
      marginBottom: ms(15),
    },
    outOfStockText: {
      color: colors.white,
      fontSize: ms(Values.XL),
      fontFamily: 'Montserrat-SemiBold',
      marginLeft: ms(8),
    },
    nInput: {
      fontSize: ms(Values.XL),
      fontFamily: 'Montserrat-SemiBold',
      color: colors.text,
    },
  });
};

export default useStyles;
