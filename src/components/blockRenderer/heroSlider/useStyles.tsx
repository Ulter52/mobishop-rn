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
       flex: 1,
       marginHorizontal: ms(Values.CONTAINER_MARGIN),
       marginVertical: ms(Values.CONTAINER_MARGIN),
       overflow: 'hidden',
       borderRadius: ms(Values.BORDER_RADIUS),
    },
    heroSliderImage: {
       width: '100%',
       height: '100%',
       resizeMode: 'contain',
    },

  });
};

export default useStyles;
