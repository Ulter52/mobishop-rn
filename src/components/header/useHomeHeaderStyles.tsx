import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Values from '@config/values';
import useScale from '@utils/useScale';


const useStyles = () => {
  const { colors } = useTheme();
  const { ms } = useScale();

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      minHeight: ms(Values.XL_TEXT_HEIGHT),
    },
    logo: {
      width: ms(40),
      height: ms(40),
      borderRadius: ms(Values.BORDER_RADIUS) * 2,
      resizeMode: 'contain',
      marginRight: ms(Values.CONTAINER_MARGIN),
    },
    searchBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: ms(Values.BORDER_RADIUS) * 2,
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      height: ms(Values.S_TEXT_HEIGHT),
      borderWidth: ms(Values.BORDER_WIDTH),
      borderColor: colors.secondary,
    },
    searchIcon: {
      fontSize: ms(20),
      color: colors.text,
    },
    searchText: {
      flex: 1,
      marginLeft: ms(10),
      color: colors.text,
      fontSize: ms(Values.L),
      fontFamily: 'Montserrat-Regular',
    },
  });
};

export default useStyles;
