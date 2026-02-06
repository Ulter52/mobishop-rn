import {StyleSheet} from 'react-native';
import {useTheme} from '@react-navigation/native';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {colors} = useTheme();
  const {ms} = useScale();

  return StyleSheet.create({
    // Wrapper for both header and refinement bar
    headerWrapper: {
        backgroundColor: colors.lightPrimary,
        borderBottomWidth: 1,
        borderColor: colors.border,
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingVertical: ms(Values.CONTAINER_PADDING / 2),
      minHeight: ms(Values.XL_TEXT_HEIGHT),
      backgroundColor: colors.primary,
    },
    searchBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: ms(Values.BORDER_RADIUS) * 2,
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      height: ms(Values.S_TEXT_HEIGHT),
      borderWidth: ms(Values.BORDER_WIDTH),
      borderColor: colors.primary,
    },
    backButton: {
      marginRight: ms(Values.CONTAINER_MARGIN),
    },
    searchInput: {
      flex: 1,
      marginLeft: ms(10),
      color: colors.text,
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Regular',
    },
    searchText: {
      flex: 1,
      marginLeft: ms(10),
      color: colors.text,
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Regular',
    },
    icon: {
      fontSize: ms(Values.XXL),
      color: colors.primary,
    },
    // NEW/UPDATED STYLES START HERE
    cartButton: {
        marginLeft: ms(Values.CONTAINER_MARGIN),
        padding: ms(5),
    },
    cartIcon: {
        fontSize: ms(24),
        color: colors.white,
    },
    badgeContainer: {
        position: 'absolute',
        top: -4,
        right: -4,
    },
    refinementBar: {
        flexDirection: 'row',
        height: ms(Values.XL_TEXT_HEIGHT),
        borderTopWidth: 1,
        borderColor: colors.border,
    },
    refinementButton: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    refinementButtonIcon: {
        fontSize: ms(Values.XXL),
        color: colors.primary,
        marginRight: ms(Values.CONTAINER_MARGIN),
    },
    refinementButtonText: {
        fontSize: ms(Values.XL),
        fontFamily: 'Montserrat-SemiBold',
        color: colors.text,
    },
    verticalDivider: {
        width: 1,
        backgroundColor: colors.border,
    },
    appLogo: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(10),
        resizeMode: 'contain',
        marginRight: ms(Values.CONTAINER_MARGIN),
    },

  });
};

export default useStyles;
