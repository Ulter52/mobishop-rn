import React, {useEffect, useRef} from 'react';
import {
  Pressable,
  Animated,
  useWindowDimensions,
  Keyboard,
  View,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Badge} from 'react-native-elements';
import {useTheme} from '@react-navigation/native';

import AnimatedListItem from '../animatedListItem';
import useStyles from './useStyles';
import useScale from '@utils/useScale';
import {ROUTER} from '@navigations/routes';
import {useAppSelector} from '@src/store/hooks';
import {getIsLoggedIn} from '@src/store';

const TabBar = ({state, descriptors, navigation}: any) => {
  const styles = useStyles();
  const {width} = useWindowDimensions();
  const {colors} = useTheme();
  const {ms} = useScale();
  const {cart} = useAppSelector(s => s.cart);

  // 1. DIMENSIONS (Full width / Tab Count = Perfect Symmetry)
  const TAB_COUNT = state.routes.length;
  const TAB_WIDTH = width / TAB_COUNT;
  const INDICATOR_WIDTH = ms(60);

  const getIndicatorPosition = (index: number) => {
    // Center of the tab - half the indicator width
    return (TAB_WIDTH * index) + (TAB_WIDTH / 2) - (INDICATOR_WIDTH / 2);
  };

  // 2. ANIMATION VALUES
  const indicAnim = useRef(new Animated.Value(getIndicatorPosition(state.index))).current;
  const tabBarAnim = useRef(new Animated.Value(0)).current;
  const tabBarOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Handle Indicator Movement
    Animated.spring(indicAnim, {
      toValue: getIndicatorPosition(state.index),
      useNativeDriver: true,
      tension: 50,
      friction: 9,
    }).start();

    // Keyboard Listeners
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, () => {
      Animated.parallel([
        Animated.timing(tabBarAnim, {toValue: 100, duration: 250, useNativeDriver: true}),
        Animated.timing(tabBarOpacity, {toValue: 0, duration: 200, useNativeDriver: true}),
      ]).start();
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      Animated.parallel([
        Animated.timing(tabBarAnim, {toValue: 0, duration: 250, useNativeDriver: true}),
        Animated.timing(tabBarOpacity, {toValue: 1, duration: 250, useNativeDriver: true}),
      ]).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [state.index, width]);

  const getIcon = (route: any, isFocused: boolean) => {
    const color = isFocused ? colors.secondaryShade : colors.grey;
    const size = ms(28);
    switch (route.name) {
      case ROUTER.HOME:
        return <MaterialCommunityIcons size={size} color={color} name="home" />;
      case ROUTER.ACCOUNT:
        return <MaterialCommunityIcons size={size} color={color} name="account-cog" />;
      case ROUTER.CATEGORIES:
        return <MaterialIcons size={size} color={color} name="category" />;
      case ROUTER.CART:
        const itemCount = cart?.items?.length || 0;
        return (
          <View>
            <MaterialIcons size={size} color={color} name="shopping-cart" />
            {itemCount > 0 && (
              <Badge
                status="error"
                value={itemCount}
                //badgeStyle={{backgroundColor: colors.secondaryShade}}
                containerStyle={styles.badgeStyle}
              />
            )}
          </View>
        );
      default: return null;
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: tabBarOpacity,
          transform: [{translateY: tabBarAnim}],
        },
      ]}>
      <View style={styles.innerContainer}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;

          const onPress = () => {
            if (route.name === ROUTER.CART) {
              getIsLoggedIn()
                ? navigation.navigate(route.name)
                : navigation.navigate(ROUTER.AUTH, {screen: 'login'});
            } else {
              const event = navigation.emit({type: 'tabPress', target: route.key, canPreventDefault: true});
              if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
            }
          };

          return (
            <View key={route.key} style={{width: TAB_WIDTH}}>
              <Pressable
                android_ripple={{borderless: true, color: colors.secondaryShade + '20'}}
                onPress={onPress}
                style={styles.itemBtn}>
                {getIcon(route, isFocused)}
              </Pressable>
            </View>
          );
        })}

        <Animated.View
          style={[
            styles.focused,
            {
              width: INDICATOR_WIDTH,
              transform: [{translateX: indicAnim}],
            },
          ]}
        />
      </View>
    </Animated.View>
  );
};

export default TabBar;
