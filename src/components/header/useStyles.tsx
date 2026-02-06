// D:/Project/AwesomeProject/src/components/header/useStyles.tsx
import { StyleSheet } from 'react-native';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();

  return StyleSheet.create({
    headerContainer: {
      //height: ms(55), // Standard header height
      width: '100%',
      //justifyContent: 'center',
    },
    // The content wrapper now simply holds the children and provides padding
    contentWrapper: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: ms(15),
      width: '100%',
    },
  });
};

export default useStyles;
