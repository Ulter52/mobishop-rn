import React, {useEffect, useRef} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  CommonActions,
  createNavigationContainerRef,
  DefaultTheme,
  ExtendedTheme,
  NavigationContainer,
} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useNetInfo} from '@react-native-community/netinfo';
import {RootStackParamList, ROUTER} from './routes';
import Colors from '../config/colors';
import HomeNav from './home';
import Checkout from '../screens/checkout';
import Products from '../screens/productList';
import PDP from '../screens/pdp';
import Orders from '../screens/orders';
import OrderDetails from '../screens/orderDetails';
import Addresses from '../screens/addresses';
import Settings from '../screens/settings';
import Auth from './auth';
import Splash from '@src/screens/splash';
import {useAppDispatch} from '@src/store/hooks';
import {setNetworkConnection} from '@src/store/slices/other';
import CreateEditAddress from '@src/screens/createEditAddress';
import ChangePassword from '@src/screens/changePassword';
import Profile from '@src/screens/profile';
import Privacy from '@src/screens/privacy';
import ContactUs from '@src/screens/contactUs';
import Reviews from '@src/screens/review';
import SearchScreen from '@src/screens/searchScreen';
import Cart from '@src/screens/cart';
import OrderStatus from '@src/screens/OrderStatus';
import SignupScreen from '@src/screens/signup';

export const navigationRef = createNavigationContainerRef();

export function navigate(name: keyof RootStackParamList, params: any) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(CommonActions.navigate(name, params));
  }
}

export function onAuthSuccess() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: ROUTER.HOME_NAV,
          },
        ],
      }),
    );
  }
}

export function onLogout() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: ROUTER.HOME_NAV,
          },
        ],
      }),
    );
  }
}

const RootStack = createStackNavigator<RootStackParamList>();

function AppNavigation() {
  const {isConnected} = useNetInfo();
  const dispatch = useAppDispatch();

  const inOnlineRef = useRef(isConnected)

  useEffect(() => {
    dispatch(setNetworkConnection(isConnected || false));
  }, [dispatch, isConnected]);

  const AppTheme: ExtendedTheme = {
    dark: false,
    colors: {
      //primary color--> Buttons, links, inputs
      primary: Colors.PRIMARY,
      lightPrimary: Colors.LIGHT_PRIMARY,
      //secondary color--> Secondary Buttons, links, inputs
      secondary: Colors.SECONDARY,
      secondaryShade: Colors.SECONDARY_SHADE,
      //backgrounds color
      background: Colors.BACKGROUND_LIGHT,
      badgeBackground: Colors.BACKGROUND_BADGE,
      //offers and price colors
      discountBackground: Colors.DISCOUNT_BACKGROUND,
      discountText: Colors.DISCOUNT_TEXT,
      strikeText: Colors.STRIKE_TEXT,
      offerText: Colors.OFFER_TEXT,
      priceText: Colors.PRICE_TEXT,
      //warning danger colors
      notification: Colors.SECONDARY,
      //generic colors
      white: Colors.WHITE,
      text: Colors.TEXT_LIGHT,
      border: Colors.BORDER_LIGHT,
      pageHead: Colors.PAGE_HEAD_LIGHT,
      card: Colors.CARD_LIGHT,
      shade: Colors.TABBAR_SHADE_LIGHT,
      contentText: Colors.CONTENT_TEXT_LIGHT,
      subText: Colors.SUB_TEXT_LIGHT,
      filterCard: Colors.FILTER_CARD_LIGHT,
      switch: Colors.PRIMARY,
      otherIcon: Colors.SECONDARY,
      success: Colors.SUCCESS,
      danger: Colors.DANGER,
      successBackground: Colors.LIGHT_SECONDARY,
      dangerBackground: Colors.DANGER_BACKGROUND,
      grey: Colors.GREY,
      lightGrey: Colors.LIGHT_GREY,
      black: Colors.BLACK,
      headerBg: Colors.HEADER_BG_LIGHT,
      cartBtn: Colors.CART_BTN_LIGHT,
      overlay: Colors.OVERLAY_LIGHT,
      warning: Colors.WARNING,
      rating_star: Colors.RATING_STAR,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={AppTheme} ref={navigationRef}>
        <RootStack.Navigator
            initialRouteName={ROUTER.SPLASH as keyof RootStackParamList}
            screenOptions={{
                headerShown: false,
                animationEnabled: true,
            }}>
        {/* Group for main, opaque screens.*/}
            <RootStack.Group>
                <RootStack.Screen name={ROUTER.SPLASH as keyof RootStackParamList} component={Splash} />
                <RootStack.Screen name={ROUTER.HOME_NAV as keyof RootStackParamList} component={HomeNav} />
                <RootStack.Screen name={ROUTER.CHECKOUT as keyof RootStackParamList} component={Checkout} />
                <RootStack.Screen name={ROUTER.PLP as keyof RootStackParamList} component={Products} />
                <RootStack.Screen name={ROUTER.PDP as keyof RootStackParamList} component={PDP} />
                <RootStack.Screen name={ROUTER.ORDERS as keyof RootStackParamList} component={Orders} />
                <RootStack.Screen name={ROUTER.ORDER_DETAILS as keyof RootStackParamList} component={OrderDetails} />
                <RootStack.Screen name={ROUTER.ADDRESSES as keyof RootStackParamList} component={Addresses} />
                <RootStack.Screen name={ROUTER.SETTINGS as keyof RootStackParamList} component={Settings} />
                <RootStack.Screen name={ROUTER.CHANGE_PASSWORD as keyof RootStackParamList} component={ChangePassword} />
                <RootStack.Screen name={ROUTER.CREATE_EDIT_ADDRESS as keyof RootStackParamList} component={CreateEditAddress} />
                <RootStack.Screen name={ROUTER.PROFILE as keyof RootStackParamList} component={Profile} />
                <RootStack.Screen name={ROUTER.PRIVACY as keyof RootStackParamList} component={Privacy} />
                <RootStack.Screen name={ROUTER.CONTACT_US as keyof RootStackParamList} component={ContactUs} />
                <RootStack.Screen name={ROUTER.REVIEWS as keyof RootStackParamList} component={Reviews} />
                <RootStack.Screen name={ROUTER.SEARCH_SCREEN as keyof RootStackParamList} component={SearchScreen} />
                <RootStack.Screen name={ROUTER.CART as keyof RootStackParamList} component={Cart} />
                <RootStack.Screen name={ROUTER.ORDER_STATUS as keyof RootStackParamList} component={OrderStatus} />
                <RootStack.Screen name={ROUTER.SIGNUP as keyof RootStackParamList} component={SignupScreen} />
            </RootStack.Group>

            {/* a group specifically for transparent modals. */}
            <RootStack.Group
              screenOptions={{
                presentation: 'transparentModal', // This makes it a pop-up overlay
              }}>
              {/* Make sure ROUTER.AUTH is defined in your routes.ts file */}
              <RootStack.Screen name={ROUTER.AUTH} component={Auth} />
            </RootStack.Group>
        </RootStack.Navigator>

      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default AppNavigation;
