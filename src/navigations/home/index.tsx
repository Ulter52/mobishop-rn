import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';

import { getIsLoggedIn } from '@src/store';
// We no longer need the hook here, as we'll get the state on-demand.
// import { useAppSelector } from '@src/store/hooks';
// === END OF FIX ===

import TabBar from '@components/tabbar/index';
import Home from '@screens/home';
import Cart from '@screens/cart';
import Account from '@screens/account';

import Categories from '@screens/categories';
import {ROUTER, RootStackParamList} from '../routes';

export const navigationRef: any = React.createRef();

//const Tab = createBottomTabNavigator();
const Tab = createBottomTabNavigator<RootStackParamList>();


function HomeNav(): JSX.Element {
    const navigation = useNavigation();
  return (
    <SafeAreaProvider>
      <Tab.Navigator
        initialRouteName={ROUTER.HOME}
        screenOptions={{
          headerShown: false,
        }}
        tabBar={props => <TabBar {...props} />}>
        <Tab.Screen name={ROUTER.HOME} component={Home} />
        <Tab.Screen name={ROUTER.CATEGORIES} component={Categories} />
        <Tab.Screen name={ROUTER.ACCOUNT} component={Account} />
        {/*}<Tab.Screen name={ROUTER.CART} component={Cart} />*/}
        <Tab.Screen
                name={ROUTER.CART}
                component={Cart}
                listeners={{
                  tabPress: e => {
                    if (!getIsLoggedIn()) {
                      e.preventDefault();
                      navigation.navigate(ROUTER.AUTH, {screen: 'login'});
                    }
                  },
                }}
              />

      </Tab.Navigator>
    </SafeAreaProvider>
  );
}

export default HomeNav;
