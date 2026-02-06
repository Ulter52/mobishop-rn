import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    modalBackdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.background,
      padding: ms(Values.CONTAINER_PADDING),
      borderTopLeftRadius: ms(Values.BORDER_RADIUS) * 2,
      borderTopRightRadius: ms(Values.BORDER_RADIUS) * 2,
    },
    modalTitle: {
      fontSize: ms(Values.H3),
      fontFamily: 'Montserrat-Bold',
      color: colors.text,
      marginBottom: ms(16),
    },
    optionItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: ms(12),
    },
    optionText: {
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Regular',
      color: colors.text,
    },
    checkmarkIcon: {
      fontSize: ms(22),
      color: colors.primary,
    },
  });
};

export default useStyles;
