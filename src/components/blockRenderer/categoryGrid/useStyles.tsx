import { useTheme } from '@react-navigation/native';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();

  return StyleSheet.create({
    gridContainer: {
      width: width - ms(Values.CONTAINER_MARGIN * 2),
      marginHorizontal: ms(Values.CONTAINER_MARGIN),
      marginBottom: ms(Values.CONTAINER_MARGIN),
      borderRadius: ms(Values.BORDER_RADIUS),
      elevation: ms(Values.ELEVATION)
    },
    gridContainerGradient: {
      flex: 1,
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    titleCard: {
      width: '100%',
      padding: ms(Values.CONTAINER_MARGIN) * 2,
      marginBottom: ms(Values.CONTAINER_MARGIN),
      overflow: 'hidden',
      borderRadius: ms(Values.BORDER_RADIUS),
    },
    gridTitle: {
      fontSize: ms(Values.XXL),
      fontWeight: 'bold',
      //textAlign: 'center',
    },
    itemCard: {
      width: '45%',
      backgroundColor: colors.card, // No background for the item card itself
      marginBottom: ms(Values.CONTAINER_MARGIN) * 2,
      //padding: ms(Values.CONTAINER_PADDING),
      borderRadius: ms(Values.BORDER_RADIUS),
      overflow: 'hidden', // Ensure the rounded corners work with transparent background
      borderWidth: 1,
      borderColor: colors.border,
    },
    gridImage: {
      width: '100%',
      height: ms(150),
      resizeMode: 'cover',
      marginTop: ms(Values.CONTAINER_MARGIN),
    },
    gridLabelContainer: {
      flex: 1, // Ensure this takes up full width
      paddingVertical: ms(Values.CONTAINER_PADDING),
      paddingHorizontal: ms(Values.CONTAINER_PADDING),
      justifyContent: 'center', // Center the text vertically within the container
    },
    gridLabel: {
      fontSize: ms(Values.L),
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.text, // Default text color for item card labels
    },
  });
};

export default useStyles;
