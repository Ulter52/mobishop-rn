import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const {width} = useWindowDimensions();
  const commonStyles = useCommonStyles();

  return StyleSheet.create({
    /* ===============================
       PARENT LAYOUT
    ================================ */
    parentContainer: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: colors.white,
      //padding: ms(Values.CONTAINER_PADDING) / 2,
    },

    /* ===============================
       LEFT SIDEBAR
    ================================ */
    leftChildContainer: {
      flex: 1,
      backgroundColor: colors.lightGrey,
      borderRightWidth: 1,
      borderRightColor: colors.border,
    },

    leftChildContent: {
      alignItems: 'center',
      paddingBottom: ms(Values.CONTAINER_PADDING),
    },

    sectionButton: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: ms(Values.CONTAINER_MARGIN * 0.5),
      paddingVertical: ms(6),
      width: '100%',
    },

    /* SELECTED / FOCUSED SECTION */
    selectedSection: {
      backgroundColor: colors.card,
      borderLeftWidth: ms(Values.BORDER_RADIUS),
      borderLeftColor: colors.secondaryShade,
      elevation: ms(Values.ELEVATION),
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },

    sectionImage: {
      width: ms(70),
      height: ms(70),
      borderRadius: ms(70),
      marginBottom: ms(4),
    },

    sectionText: {
      fontSize: ms(Values.S),
      fontWeight: 'bold',
      textAlign: 'center',
      maxWidth: 70,
      lineHeight: ms(14),
      color: colors.text,
    },

    /* ===============================
       RIGHT CONTENT
    ================================ */
    rightChildContainer: {
      flex: 4,
      padding: ms(Values.CONTAINER_PADDING * 0.5),
    },

    breadcrumbContainer: {
      marginBottom: ms(Values.CONTAINER_MARGIN),
    },

    breadcrumbItem: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    breadcrumbText: {
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      color: colors.secondary,
    },

    breadcrumbSeparator: {
      fontSize: ms(Values.L),
      marginHorizontal: ms(4),
      color: colors.text,
    },

    gridContainer: {
      paddingBottom: ms(Values.CONTAINER_PADDING),
    },

    /* ===============================
       CATEGORY / PRODUCT CARDS
    ================================ */
    card: {
      flex: 1,
      maxWidth: '48%',
      marginHorizontal: '1%',
      marginBottom: ms(Values.CONTAINER_MARGIN),
      backgroundColor: colors.card,
      borderRadius: ms(Values.BORDER_RADIUS),
      elevation: ms(Values.ELEVATION),
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.15,
      shadowRadius: 2,
      overflow: 'hidden',
    },

    cardImage: {
      width: '100%',
      height: ms(120),
      borderTopLeftRadius: ms(Values.BORDER_RADIUS),
      borderTopRightRadius: ms(Values.BORDER_RADIUS),
    },

    cardTitle: {
      padding: ms(Values.CONTAINER_PADDING * 0.5),
      fontSize: ms(Values.M),
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.text,
    },

    noChildrenText: {
      fontSize: ms(Values.M),
      color: colors.text,
      textAlign: 'center',
      marginTop: ms(Values.CONTAINER_MARGIN),
    },

    /* ===============================
       VIEW ALL BUTTON
    ================================ */
    viewAllButton: {
      margin: ms(Values.CONTAINER_MARGIN),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      backgroundColor: colors.primary,
      borderRadius: ms(Values.BORDER_RADIUS),
      alignItems: 'center',
      justifyContent: 'center',
      elevation: ms(Values.ELEVATION),
    },

    viewAllText: {
      color: '#FFF',
      fontSize: ms(Values.L),
      fontWeight: 'bold',
    },
  });
};

export default useStyles;
