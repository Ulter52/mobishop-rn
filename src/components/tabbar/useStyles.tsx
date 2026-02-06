import {useTheme} from '@react-navigation/native';
import {StyleSheet, Platform} from 'react-native';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const {colors} = useTheme();
  const {ms} = useScale();

  return StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'transparent',
    },
    innerContainer: {
      flexDirection: 'row',
      width: '100%',
      height: Platform.OS === 'ios' ? ms(80) : ms(60), // Taller bar
      backgroundColor: colors.card,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      // Premium Shadow
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 20,
      paddingBottom: Platform.OS === 'ios' ? ms(20) : 0, // Handle Notch
    },
    itemBtn: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
    },
    focused: {
      height: ms(5),
      position: 'absolute',
      bottom: 0,
      borderTopRightRadius: ms(10),
      borderTopLeftRadius: ms(10),
      backgroundColor: colors.secondaryShade,
    },
    badgeStyle: {
      position: 'absolute',
      top: ms(-12),
      left: ms(15),
    },
  });
};

export default useStyles;
