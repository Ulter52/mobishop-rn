import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    centered: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    listContainer: {
      paddingHorizontal: ms(5),
    },
    productItemPressable: {
      flex: 1,
      maxWidth: '50%',
    },
    productItem: {
      flex: 1,
      margin: 5,
      padding: 10,
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#E0E0E0',
    },
    productImage: {
      height: ms(120),
      width: '100%',
      backgroundColor: '#EEEEEE',
      borderRadius: 4,
      marginBottom: ms(8),
    },
    productName: {
      fontSize: ms(14),
      fontWeight: '600',
      color: colors.text,
      minHeight: ms(34),
    },
    productBrand: {
      fontSize: ms(12),
      color: 'gray',
      marginTop: ms(4),
    },
    productAttributes: {
      fontSize: ms(11),
      color: 'gray',
      marginTop: ms(4),
    },
  });
};

export default useStyles;
