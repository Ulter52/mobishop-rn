// useStyles.tsx
import react, { StyleSheet, useWindowDimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();
  const { width } = useWindowDimensions();

  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      padding: ms(Values.CONTAINER_PADDING),
    },
    contactItem: {
      width: '100%',
      paddingTop: ms(Values.CONTAINER_PADDING),
      alignItems: 'center',
      backgroundColor: colors.card,
      elevation: ms(Values.ELEVATION),
      borderRadius: ms(Values.BORDER_RADIUS),
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: ms(Values.ELEVATION),
        }
    },
    button: {
      backgroundColor: colors.lightPrimary,
      padding: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      width: '80%',
      alignItems: 'center',
    },
    buttonText: {
      color: colors.primary,
      fontSize: ms(Values.XL),
      fontWeight: 'bold',
    },
    address: {
      color: colors.primary,
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      marginTop: ms(Values.CONTAINER_MARGIN),
      textAlign: 'center',
    },
  });
};

export default useStyles;