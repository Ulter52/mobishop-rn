import {useTheme} from '@react-navigation/native';
import {StyleSheet, useWindowDimensions, Platform} from 'react-native';
import useCommonStyles from '@config/useCommonStyles';
import Values from '@config/values';
import useScale from '@utils/useScale';

const useStyles = () => {
  const { ms } = useScale();

  return StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)", // faded background
        justifyContent: "center",
        alignItems: "center",
      },
      card: {
        width: "80%",
        backgroundColor: "#fff",
        borderRadius: ms(10),
        padding: ms(24),
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        elevation: ms(5), // Android shadow
      },
      title: {
        fontSize: ms(18),
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: ms(10),
      },
      subtitle: {
        marginTop: ms(10),
        textAlign: "center",
        color: "#666",
      },
      icon: {
        fontSize: ms(24),
        color: 'red',
      },
  });
};

export default useStyles;
