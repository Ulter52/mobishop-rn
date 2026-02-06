import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions} from 'react-native';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {colors} = useTheme();
  const {width} = useWindowDimensions();
  const {ms} = useScale();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'red',
      margin: ms(Values.CONTAINER_PADDING),
    },
  });
};

export default useStyles;