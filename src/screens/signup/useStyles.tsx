import {useTheme} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import useScale from '@utils/useScale';
import Values from '@config/values';

function useSignupStyles() {
  const {ms} = useScale();
  const {colors} = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      padding: ms(Values.CONTAINER_PADDING * 2),
      paddingBottom: ms(50),
    },
    bottom: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: ms(20),
    },
    btnStyle: {
      borderRadius: ms(Values.BORDER_RADIUS),
      height: ms(Values.BUTTON_HEIGHT),
      width: '100%', // Button takes full width
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary,
    },
    btnTitle: {
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Bold',
      color: colors.white,
    },
    signUp: {
      width: '100%',
      alignItems: 'center',
      marginTop: ms(2 * Values.CONTAINER_MARGIN),
    },
    signupText: {
      fontSize: ms(Values.M),
      color: colors.text,
      fontFamily: 'Montserrat-Regular',
    },
    signUpTextBtn: {
      color: colors.primary,
      fontFamily: 'Montserrat-SemiBold',
    },
    input: {
      fontSize: ms(Values.M),
      color: colors.text,
      fontFamily: 'Montserrat-Regular',
      width: '100%',
      height: '100%',
    },
    passwordContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
    },
    passwordInput: {
      flex: 1,
      fontSize: ms(Values.M),
      color: colors.text,
      fontFamily: 'Montserrat-Regular',
    },
    genderIconWrapper: {
      marginBottom: ms(Values.CONTAINER_MARGIN * 2),
    },
    genderLabel: {
        fontSize: ms(Values.M),
        color: colors.subText,
        fontFamily: 'Montserrat-Regular',
        marginBottom: ms(10),
    },
    genderIconContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    genderIconCircle: {
      width: ms(80),
      height: ms(80),
      borderRadius: ms(40),
      borderWidth: 2,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.card,
    },
    genderIconSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    genderIconText: {
      marginTop: ms(5),
      color: colors.subText,
      fontFamily: 'Montserrat-Regular',
    },
    datePickerText: {
      color: colors.text,
      padding: ms(Values.CONTAINER_PADDING),
    },
    datePickerPlaceholder: {
      color: colors.border,
    },
  });
}

export default useSignupStyles;

