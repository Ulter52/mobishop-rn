import React from 'react';
import { useCallback, useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import SplashScreen from 'react-native-splash-screen';

import UserNav from '@navigations/index';
import { store } from '@store/index';
import { checkAuthorization } from '@src/store/slices/user';
import { initializeSettings } from '@src/store/slices/settings.slice';
import Colors from '@src/config/colors';
import OfflineModal from '@src/components/offlineModal';
import useNetworkStatus from '@src/hooks/useNetworkStatus';

function App(): JSX.Element {
  const isOffline = useNetworkStatus();
  const backgroundStyle = {
    backgroundColor: Colors.BACKGROUND_LIGHT,
    flex: 1,
  };

  const initializeApp = useCallback(async () => {
    try {
      await Promise.all([
        store.dispatch(checkAuthorization()),
        store.dispatch(initializeSettings()),
      ]);
    } catch (error) {
      console.error("Initialization error:", error);
    } finally {
      SplashScreen.hide();
    }
  }, []);

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView style={backgroundStyle} edges={['right', 'bottom', 'left']}>
          <UserNav />
          <OfflineModal visible={isOffline} />
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
