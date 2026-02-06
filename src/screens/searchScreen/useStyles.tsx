import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';

const useStyles = () => {  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      flex: 1,
    },
    loader: {
      marginTop: 20,
    },
    suggestionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: ms(15),
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    suggestionIcon: {
      fontSize: ms(20),
      color: colors.text,
      marginRight: ms(15),
    },
    suggestionText: {
      fontSize: ms(16),
      color: colors.text,
    },
    noSuggestionsText: {
      color: 'grey',
      fontStyle: 'italic',
    },
    // Styles for "Popular Searches" placeholder
    placeholderContainer: {
      padding: ms(15),
    },
    placeholderTitle: {
      fontSize: ms(18),
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: ms(10),
    },
    popularItem: {
      paddingVertical: ms(10),
    },
    popularText: {
      fontSize: ms(16),
      color: colors.primary, // Make them look clickable
    },
  });
};

export default useStyles;
