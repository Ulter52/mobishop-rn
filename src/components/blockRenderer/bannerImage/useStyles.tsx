import {useTheme} from '@react-navigation/native';
import {DimensionValue, StyleSheet, useWindowDimensions} from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const {width, height} = useWindowDimensions();

  return StyleSheet.create({
    container: {
        width: width - ms(Values.CONTAINER_MARGIN * 2),
        height: ms(Values.BANNER_HEIGHT),
        marginHorizontal: ms(Values.CONTAINER_MARGIN),
        marginVertical: ms(Values.CONTAINER_MARGIN),
        borderRadius: ms(Values.BORDER_RADIUS),
        overflow: 'hidden',
        backgroundColor: colors.background,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: ms(Values.BORDER_RADIUS),
        overflow: 'hidden',
        resizeMode: 'cover',
    },

  });
};

export default useStyles;
