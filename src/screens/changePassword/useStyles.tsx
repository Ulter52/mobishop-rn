import {useTheme} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();

  return StyleSheet.create({
    container: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      paddingVertical: ms(Values.CONTAINER_PADDING),
      backgroundColor: colors.background,
      flex: 1,
    },
    contentContainer: {
      backgroundColor: colors.card,
      paddingVertical: ms(Values.CONTAINER_PADDING *2),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    input: {
      fontSize: ms(Values.M),
      color: colors.text,
      width: '100%',
    },
    bottom: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    btnContainer: {
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
    },
    btnStyle: {
      borderRadius: ms(Values.BORDER_RADIUS),
      height: ms(Values.BUTTON_HEIGHT),
      minWidth: ms(100),
      width: '100%',
    },
    btnTitle: {
      paddingHorizontal: ms(Values.TEXT_PADDING * 2),
      paddingVertical: ms(Values.TEXT_PADDING),
      fontSize: ms(Values.XL),
      fontWeight: 'bold',
      color: colors.white,
      backgroundColor: colors.primary,
      borderRadius: ms(Values.BORDER_RADIUS),
    },
  });
};

export default useStyles;
