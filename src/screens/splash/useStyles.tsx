import {StyleSheet} from 'react-native';
import {useTheme} from '@react-navigation/native';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {ms} = useScale();
  const {colors} = useTheme();

  return StyleSheet.create({
    // Replace the old imgBg style with this container
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    safeView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      backgroundColor: colors.primary,
    },
    // Add a style for the Lottie animation
    lottieView: {
      width: '80%',
      aspectRatio: 1,
    },
    loaderContainer: {
      position: 'absolute',
      bottom: ms(50),
    },
  });
};

export default useStyles;
