import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms, vs, mvs } = useScale();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
    },
    innerContainer: {
      width: '100%',
      backgroundColor: colors.card,
      marginVertical: ms(Values.CONTAINER_MARGIN),
      padding: ms(Values.CONTAINER_PADDING),
      elevation: ms(Values.ELEVATION),
      borderRadius: ms(Values.BORDER_RADIUS),
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: ms(Values.ELEVATION),
        },
    },
    text: {
      fontSize: ms(Values.L),
      color: colors.text,
    },
    label: {
      fontSize: ms(Values.L),
      color: colors.text,
      marginBottom: ms(Values.CONTAINER_MARGIN),
      fontWeight: 'bold',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: ms(Values.BORDER_RADIUS),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      backgroundColor: colors.card,
    },
    icon: {
      marginRight: ms(Values.CONTAINER_MARGIN),
    },
    input: {
      flex: 1,
      fontSize: ms(Values.L),
      color: colors.text,
      paddingVertical: ms(Values.CONTAINER_PADDING),
    },
    genderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: ms(Values.CONTAINER_MARGIN),
    },
    genderOption: {
      flex: 1,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: ms(Values.BORDER_RADIUS),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      alignItems: 'center',
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      backgroundColor: colors.cards,
    },
    genderOptionSelected: {
      backgroundColor: colors.lightPrimary,
      //borderColor: colors.primary,
    },
    genderText: {
      fontSize: ms(Values.L),
      color: colors.text,
    },
    genderTextSelected: {
      color: colors.primary,
      fontWeight: 'bold',
    },
    buttonContainer: {
      marginTop: mvs(20),
    },
    button: {
      paddingVertical: vs(15),
      borderRadius: ms(10),
      alignItems: 'center',
    },
    saveButton: {
      //backgroundColor: colors.secondary,
    },
    buttonText: {
      backgroundColor: colors.primary,
      color: colors.card,
      fontSize: ms(Values.XL),
      fontWeight: 'bold',
      paddingHorizontal: ms(Values.CONTAINER_PADDING * 2),
      paddingVertical: ms(Values.CONTAINER_PADDING * 0.5),
      borderRadius: ms(Values.BORDER_RADIUS),
    },
  });
};

export default useStyles;