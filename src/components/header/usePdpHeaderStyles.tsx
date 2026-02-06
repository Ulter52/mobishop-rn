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
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconButton: {
      width: ms(40),
      height: ms(40),
      justifyContent: 'center',
      alignItems: 'center',
    },
    icon: {
      fontSize: ms(24),
      color: colors.white,
    },
    title: {
      flex: 1,
      textAlign: 'center',
      fontSize: ms(Values.PAGE_HEAD),
      fontFamily: 'Montserrat-Bold',
      color: colors.white,
    },
    badgeContainer: {
      position: 'absolute',
      top: 5,
      right: 5,
    },
  });
};

export default useStyles;
