import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: ms(8),
      height: ms(16), // Reserve height to prevent layout shift
    },
    starIcon: {
      fontSize: ms(14),
      marginRight: ms(1),
    },
    reviewCount: {
      fontSize: ms(12),
      color: colors.text,
      marginLeft: ms(4),
      fontFamily: 'Montserrat-Regular',
    },
  });
};

export default useStyles;
