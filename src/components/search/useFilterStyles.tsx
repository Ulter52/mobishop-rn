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
  const {width} = useWindowDimensions();
  const orientation = useGetOrientation();

  return StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: colors.background,
      },
      header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: ms(Values.CONTAINER_PADDING),
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
      },
      headerTitle: {
        fontSize: ms(Values.XXL),
        fontWeight: 'bold',
        color: colors.text,
      },
      closeButton: {
        fontSize: ms(Values.XL),
        color: '#007AFF',
      },
      contentContainer: {
        flexDirection: 'row',
        flex: 1,
      },
      leftPanel: {
        flex: 1,
        paddingVertical: ms(Values.CONTAINER_PADDING),
        borderRightWidth: 1,
        borderRightColor: '#E0E0E0',
        backgroundColor: '#F9F9F9',
      },
      categoryItem: {
        paddingVertical: ms(Values.CONTAINER_PADDING),
        paddingLeft: ms(Values.CONTAINER_PADDING),
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
      },
      categoryText: {
        fontSize: ms(Values.XL),
        color: '#333',
      },

      categoryItemSelected: {
          backgroundColor: '#007AFF33', // or any highlight color / opacity
        },
        categoryTextSelected: {
          color: '#007AFF',
          fontWeight: 'bold',
        },

      rightPanel: {
        flex: 2,
        padding: ms(Values.CONTAINER_PADDING),
      },
      filterTitle: {
        fontSize: ms(Values.XL),
        fontWeight: 'bold',
        marginBottom: ms(Values.CONTAINER_MARGIN),
      },
      filterOptions: {
        flexGrow: 1,
      },
      optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: ms(Values.CONTAINER_PADDING),
      },
      checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: ms(Values.BORDER_RADIUS),
        marginRight: ms(Values.CONTAINER_MARGIN),
      },
      checkboxSelected: {
        width: 20,
        height: 20,
        backgroundColor: '#007AFF',
        borderRadius: ms(Values.BORDER_RADIUS),
        marginRight: ms(Values.CONTAINER_MARGIN),
      },
      optionText: {
        fontSize: ms(Values.XL),
        color: '#333',
      },
      footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: ms(Values.CONTAINER_PADDING),
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
      },
      clearButton: {
        flex: 1,
        padding: ms(Values.CONTAINER_PADDING),
        marginRight: ms(Values.CONTAINER_MARGIN)/2,
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        borderRadius: ms(Values.BORDER_RADIUS),
      },
      clearButtonText: {
        fontSize: ms(Values.XL),
        fontWeight: 'bold',
        color: '#333',
      },
      applyButton: {
        flex: 1,
        padding: ms(Values.CONTAINER_PADDING),
        marginLeft: ms(Values.CONTAINER_MARGIN)/2,
        alignItems: 'center',
        backgroundColor: colors.primary,
        borderRadius: ms(Values.BORDER_RADIUS),
      },
      applyButtonText: {
        fontSize: ms(Values.XL),
        fontWeight: 'bold',
        color: 'white',
      },

  });
};

export default useStyles;
