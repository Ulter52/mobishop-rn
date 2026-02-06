import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { useTheme } from '@react-navigation/native';
import { useAppDispatch } from '../../store/hooks';

import CustomStatusBar from '@components/customStatusBar';
import useStyles from './useStyles';
import { ROUTER } from '../../navigations/routes';
import { fetchHomepageData } from '@src/store/slices/homepage';
import { getCategories } from '@src/store/slices/categories';

// --- 1. Hardcode the path to your static Lottie file ---
const STATIC_LOTTIE_ANIMATION = require('@assets/anim/splash.json');

const Splash: React.FC<any> = props => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  // --- 2. Simplified navigation and data fetching logic ---
  useEffect(() => {
    // We can still pre-fetch non-critical data while the splash is showing.
    dispatch(fetchHomepageData());
    dispatch(getCategories());

    // Navigate to the home screen after a fixed duration.
    const timer = setTimeout(() => {
      props.navigation.replace(ROUTER.HOME_NAV);
    }, 2000); // A 2-second splash screen is standard.

    return () => clearTimeout(timer); // Cleanup on unmount.
  }, [dispatch, props.navigation]);

  // --- 3. Render the static animation ---
  return (
    <>
      <CustomStatusBar
        color={colors.primary} // Use a static background color.
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <SafeAreaView style={styles.safeView}>
          <LottieView
            source={STATIC_LOTTIE_ANIMATION} // Use the required JSON file directly.
            autoPlay
            loop={true}
            style={styles.lottieView}
            resizeMode="cover"
          />
        </SafeAreaView>
      </View>
    </>
  );
};

export default Splash;
