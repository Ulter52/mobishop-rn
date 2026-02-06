import React from 'react';
import { View, ImageBackground, StyleSheet, ColorValue, StatusBar, Platform } from 'react-native'; // Import Platform
import { useTheme } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useStyles from './useStyles';
import useScale from '@utils/useScale';

// ... isColorDark helper function remains unchanged ...
const isColorDark = (color: ColorValue | undefined): boolean => {
  if (!color) return false;
  const colorStr = color.toString();
  let r: number, g: number, b: number;
  if (colorStr.startsWith('#')) {
    let hex = colorStr.slice(1);
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    if (hex.length !== 6) return false;
    r = parseInt(hex.slice(0, 2), 16);
    g = parseInt(hex.slice(2, 4), 16);
    b = parseInt(hex.slice(4, 6), 16);
  } else {
    return false;
  }
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
};


type DynamicHeaderProps = {
  background?: {
    type: 'solid' | 'gradient' | 'image';
    color?: string;
    colors?: string[];
    source?: any;
  };
  children: React.ReactNode;
  height?: number;
  paddingBottom?: number;
};

const DynamicHeader: React.FC<DynamicHeaderProps> = ({
  background,
  children,
  height,
  paddingBottom,
}) => {
  const { colors } = useTheme();
  const styles = useStyles();
  const { ms } = useScale();
  // --- 3. THIS IS THE FIX ---
  // Get the safe area insets. The `top` value is the height of the status bar/notch.
  const insets = useSafeAreaInsets();

  // Define the height of the actual content (logo, search bar, etc.)
  const headerContentHeight = height || ms(60);
  const bottomPadding = paddingBottom === undefined ? ms(10) : paddingBottom;

  // The total height of the component is the content + the top inset + the bottom padding.
  const totalHeaderHeight = headerContentHeight + insets.top + bottomPadding;

  // The top padding for the *content wrapper* is just the top inset plus a small margin.
  const contentPaddingTop = insets.top + ms(10);
  // --- END OF FIX ---

  let isDarkBackground: boolean;
  const renderBackground = () => {
    // This logic is correct and remains unchanged
    if (!background) {
      isDarkBackground = isColorDark(colors.background);
      return <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]} />;
    }
    switch (background.type) {
      case 'gradient':
        isDarkBackground = isColorDark(background.colors?.[0]);
        return <LinearGradient colors={background.colors || []} style={StyleSheet.absoluteFill} />;
      case 'image':
        isDarkBackground = true;
        return <ImageBackground source={background.source} style={StyleSheet.absoluteFill} resizeMode="cover" />;
      case 'solid':
      default:
        isDarkBackground = isColorDark(background.color);
        return <View style={[StyleSheet.absoluteFill, { backgroundColor: background.color || colors.background }]} />;
    }
  };

  const backgroundComponent = renderBackground();

  return (
    // This container now has a calculated total height
    <View
      style={[
        styles.headerContainer,
        {
          height: totalHeaderHeight,
        },
      ]}
    >
      <StatusBar
        backgroundColor="transparent"
        barStyle={isDarkBackground ? 'light-content' : 'dark-content'}
        translucent={true}
      />

      {backgroundComponent}

      {/* The content wrapper is given the correct padding to position it perfectly */}
      <View style={[styles.contentWrapper, { paddingTop: contentPaddingTop, paddingBottom: bottomPadding }]}>
        {children}
      </View>
    </View>
  );
};

export default DynamicHeader;
