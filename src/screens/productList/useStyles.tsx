import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';
import Values from '@config/values';
import useGetOrientation from '@utils/useGetOrientation';
import useScale from '@utils/useScale';


const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const {width, height} = useWindowDimensions();
  const orientation = useGetOrientation();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    filterButton: {
      backgroundColor: colors.lightPrimary,
      paddingVertical: 8,
      paddingHorizontal: 15,
      borderRadius: 8,
    },
    filterButtonText: {
      color: '#FFFFFF',
      fontWeight: '600',
    },
    centered: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    listContainer: {
      paddingHorizontal: ms(Values.CONTAINER_PADDING/2),
    },
    productItemPressable: {
      flex: 1,
    },
  });
};

export default useStyles;
