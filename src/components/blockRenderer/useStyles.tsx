import {useTheme} from '@react-navigation/native';
import {DimensionValue, StyleSheet} from 'react-native';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();

  return StyleSheet.create({
    confirmContentContainer: {
      alignItems: 'center',
    },

  });
};

export default useStyles;
