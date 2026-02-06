import {useTheme} from '@react-navigation/native';
import {DimensionValue, StyleSheet, useWindowDimensions} from 'react-native';

import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {colors} = useTheme();
  const {width, height} = useWindowDimensions();
  const {ms, isLandscape} = useScale();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    stickyHeader:{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ms(Values.CONTAINER_PADDING),
        justifyContent: 'space-between',
        width: '100%',
        paddingBottom: ms(Values.CONTAINER_PADDING), // Added some padding below the header
        borderBottomWidth: 1, // Optional: Add a subtle separator line
        borderBottomColor: colors.border,
        //backgroundColor:colors.background
        },
    logo: {
      width: ms(40),
      height: ms(40),
    },
    scrollContent: {
      paddingTop: ms(Values.CONTAINER_PADDING),
      paddingBottom: ms(Values.CONTAINER_PADDING * 6), // Ensure enough space at the bottom
    },
    centered: { // --- STYLE for the loading indicator ---
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

  });
};

export default useStyles;
