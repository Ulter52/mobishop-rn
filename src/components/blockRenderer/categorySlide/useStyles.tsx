import { useTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();
  const { colors } = useTheme();

  return StyleSheet.create({
    container: {
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.card,
      elevation: ms(Values.ELEVATION),

    },
    mainTitle: {
      fontSize: ms(Values.XL),
      fontWeight: 'bold',
      color: colors.text,
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      marginBottom: ms(Values.CONTAINER_PADDING),

    },
    listContentContainer: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
    },
    card: {
      width: ms(90),
      marginRight: ms(Values.CONTAINER_MARGIN),
      marginVertical: ms(Values.CONTAINER_MARGIN),
      alignItems: 'center',
      borderRadius: ms(Values.BORDER_RADIUS),
      backgroundColor: colors.white,
      elevation: ms(Values.ELEVATION),
    },
    image: {
      width: ms(70),
      height: ms(70),
      //borderRadius: ms(40), // Make it a perfect circle
      marginBottom: ms(8),
    },
    label: {
      fontSize: ms(Values.S),
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
    },
  });
};

export default useStyles;
