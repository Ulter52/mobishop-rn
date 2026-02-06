import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Badge } from 'react-native-elements';
import { useAppSelector } from '@src/store/hooks';
import { ROUTER, RootStackParamList } from '@src/navigations/routes';
import { getIsLoggedIn } from '@src/store';
import useStyles from './usePdpHeaderStyles';

type PDPHeaderContentProps = {
  title?: string;
};

const PDPHeaderContent = ({ title }: PDPHeaderContentProps) => {
  const styles = useStyles();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { cart } = useAppSelector(s => s.cart);

  const handleCartPress = () => {
    if (getIsLoggedIn()) {
      navigation.navigate(ROUTER.CART as any);
    } else {
      // Navigate to Auth modal
      navigation.navigate(ROUTER.AUTH, { screen: 'login' });
    }
  };


  return (
    <View style={styles.container}>
      {/* Left: Back Button */}
      <Pressable onPress={() => navigation.goBack()} style={styles.iconButton}>
        <Ionicons name="arrow-back" style={styles.icon} />
      </Pressable>

      {/* Center: Title */}
      <Text style={styles.title} numberOfLines={1}>
        {title || 'Details'}
      </Text>

      {/* Right: Cart Button */}
      <Pressable onPress={handleCartPress} style={styles.iconButton}>
        <Ionicons name="cart-outline" style={styles.icon} />
        {cart?.items?.length > 0 && (
          <Badge
            status="error"
            value={cart.items.length}
            containerStyle={styles.badgeContainer}
          />
        )}
      </Pressable>
    </View>
  );
};

export default PDPHeaderContent;
