import {useTheme} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';
import Values from '@config/values';
import useGetOrientation from '@utils/useGetOrientation';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const orientation = useGetOrientation();

  return StyleSheet.create({
    container: {
      ...commonStyles.container,
      backgroundColor: colors.background,
    },
    contentContainer: {
      paddingBottom: ms(120),
    },
    innerContainer: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      flexWrap: 'wrap',
      flexDirection: 'column',
    },
    animItem: {
      width: '100%',
      marginBottom: ms(10),
    },
    animLeft: {
      paddingRight: orientation === 'LANDSCAPE' ? ms(Values.CONTAINER_PADDING) : 0,
    },
    animRight: {
      paddingLeft: orientation === 'LANDSCAPE' ? ms(Values.CONTAINER_PADDING) : 0,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: ms(15),
      paddingHorizontal: ms(15),
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    leftIcon: {
      marginRight: ms(15),
      backgroundColor: colors.card,
      color: colors.secondaryShade,
      padding: ms(10),
      borderRadius: ms(50),
    },
    itemText: {
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-SemiBold',
      color: '#000000', // Unified black text color
    },
    rightIcon: {
        color: colors.secondaryShade,},
    accountIcon: {
      marginRight: ms(20),
      backgroundColor: colors.card,
      color: colors.secondaryShade,
      padding: ms(Values.TEXT_PADDING),
      borderRadius: ms(50),
      width: ms(50),
    },
    accountCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: ms(20),
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    userInfo: {
          alignItems: 'center',
    },
    gradientBackground: {
      paddingBottom: ms(20),
    },
    accountHeading: {
          position: 'absolute',
          left: ms(20),
          top: ms(20),
          color: '#fff',
          fontSize: ms(18),
          fontWeight: 'bold',
        },
        profileInfoContainer: {
          flex: 1,
          alignItems: 'center',
        },
    accountIcon: {
      marginBottom: ms(10),
    },
    scrollView: {
      backgroundColor: colors.background,
    },
    fullName: {
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      fontFamily: 'Montserrat-Bold',
      color: colors.white, // Unified black color for the name
    },
    email: {
      fontSize: ms(Values.M),
      fontWeight: 'normal',
      fontFamily: 'Montserrat-Regular',
      color: colors.white, // Unified black color for the email
    },
  });
};

export default useStyles;
