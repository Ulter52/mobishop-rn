import {useTheme} from '@react-navigation/native';
import {DimensionValue, StyleSheet, useWindowDimensions} from 'react-native';

import Values from '@config/values';
import useGetOrientation from '@utils/useGetOrientation';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const {width} = useWindowDimensions();
  const orientation = useGetOrientation();

  return StyleSheet.create({
container: {
      backgroundColor: colors.background,
    },

    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    card: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: ms(Values.BORDER_RADIUS),
      padding: ms(Values.CONTAINER_PADDING),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      backgroundColor: colors.card,
    },

    sectionTitle: {
      fontSize: ms(Values.XL),
      fontWeight: '600',
      marginBottom: ms(Values.CONTAINER_MARGIN),
      color: colors.text,
    },

    orderId: {
      fontSize: ms(Values.XXL),
      fontWeight: '700',
      color: colors.text,
    },

    detailText: {
      fontSize: ms(Values.L),
      color: colors.text,
      marginBottom: 4,
    },

    itemsHeader: {
      paddingBottom: ms(Values.CONTAINER_PADDING),
    },

    itemCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: ms(Values.CONTAINER_PADDING),
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: ms(Values.BORDER_RADIUS),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      backgroundColor: colors.card,
    },

    itemImg: {
      width: 64,
      height: 64,
      borderRadius: ms(Values.BORDER_RADIUS),
      marginRight: ms(Values.CONTAINER_PADDING),
    },

    itemInfo: {
      flex: 1,
    },

    productTitle: {
      fontSize: ms(Values.L),
      fontWeight: '600',
      color: colors.text,
    },

    price: {
      fontSize: ms(Values.M),
      color: colors.text,
    },

    qty: {
      fontSize: ms(Values.M),
      color: colors.text,
    },

    returnButton: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingVertical: ms(Values.CONTAINER_PADDING / 2),
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.warning,
    },

    returnText: {
      color: '#FFF',
      fontWeight: '600',
      fontSize: ms(Values.M),
    },

    priceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: ms(Values.CONTAINER_MARGIN),
    },

    priceDetailsContent: {
      backgroundColor: colors.background,
      padding: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
    },

    priceLabel: {
      fontSize: ms(Values.L),
      color: colors.text,
    },

    priceValue: {
      fontSize: ms(Values.L),
      color: colors.text,
    },

    bold: {
      fontWeight: '700',
    },

    invoiceButton: {
      marginTop: ms(Values.CONTAINER_MARGIN),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
      alignItems: 'center',
    },

    invoiceText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: ms(Values.L),
    },
    listContent: {
      paddingBottom: ms(Values.CONTAINER_PADDING),
    },

    stickyFooter: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: 16,
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderColor: '#E0E0E0',
    },

    ctaButton: {
      backgroundColor: colors.secondary,
      paddingVertical: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
      alignItems: 'center',
    },

    ctaText: {
      color: '#fff',
      fontSize: ms(Values.XL),
      fontWeight: '600',
    },

    bottomSpacer: {
      height: 90,
    },

  });
};

export default useStyles;
