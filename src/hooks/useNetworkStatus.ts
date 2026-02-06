import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

const useNetworkStatus = (): boolean => {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const offline =
        state.isConnected === false ||
        state.isInternetReachable === false;

      setIsOffline(offline);
    });

    return unsubscribe;
  }, []);

  return isOffline;
};

export default useNetworkStatus;
