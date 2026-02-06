import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: ms(Values.CONTAINER_PADDING * 2),
    },
    lottie: {
      width: ms(200),
      height: ms(200),
      marginBottom: ms(20),
    },
    title: {
      fontFamily: 'Montserrat-Bold',
      fontSize: ms(Values.PAGE_HEAD),
      color: colors.pageHead,
      textAlign: 'center',
      marginBottom: ms(10),
    },
    message: {
      fontFamily: 'Montserrat-Regular',
      fontSize: ms(Values.L),
      color: colors.text,
      textAlign: 'center',
      marginBottom: ms(40),
      lineHeight: ms(24),
    },
    btn: {
      width: '100%',
      height: ms(50),
      borderRadius: ms(Values.BORDER_RADIUS * 2),
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: ms(15),
    },
    btnText: {
      fontFamily: 'Montserrat-Bold',
      fontSize: ms(Values.L),
    },
    primaryBtn: {
      backgroundColor: colors.secondary,
    },
    primaryBtnText: {
      color: colors.white,
    },
    secondaryBtn: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    },
    secondaryBtnText: {
      color: colors.text,
    },
  });
};

export default useStyles;
