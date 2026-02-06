import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';
import Values from '@config/values';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    // New outer container for the flex layout
    outerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingVertical: ms(8),
      backgroundColor: colors.background,
      borderBottomWidth: ms(1),
      borderBottomColor: colors.border,
    },
    // Shared style for both cards
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: ms(12),
      paddingVertical: ms(8),
      borderRadius: ms(Values.BORDER_RADIUS),
      height: ms(40),
    },
    // Specific style for the left button card
    sortButton: {
      backgroundColor: colors.card,
      borderWidth: ms(1),
      borderColor: colors.border,
      flex: 0.8, // Give it a smaller flex-grow factor
    },
    // Specific style for the right display card
    sortDisplay: {
        backgroundColor: colors.card,
        justifyContent: 'center',
        flex: 1, // Let it take up the remaining space
        marginLeft: ms(10),
    },
    icon: {
      fontSize: ms(18),
      color: 'green',
      marginRight: ms(8),
    },
    text: {
      fontSize: ms(Values.M),
      fontFamily: 'Montserrat-SemiBold',
      color: colors.text,
    },
    // Modal styles remain unchanged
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
