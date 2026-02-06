import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';import Ionicons from 'react-native-vector-icons/Ionicons';
import useScale from '@src/utils/useScale';
import Values from '@src/config/values';

type Props = {
  title: string;
};

const CheckoutHeader = ({ title }: Props) => {
  const { colors } = useTheme();
  const { ms } = useScale();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => navigation.goBack()}
        style={styles.backButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={ms(24)} color={colors.text} />
      </Pressable>

      <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
        {title}
      </Text>

      {/* Empty view on right to maintain title centering via space-between or padding */}
      <View style={{ width: ms(24) }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 15,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    flex: 1,
  },
});

export default CheckoutHeader;
