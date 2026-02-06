import React from 'react';
import { Modal, View, Text } from "react-native";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import useStyles from './useStyles';

const OfflineModal = ({ visible }) => {
    const styles = useStyles();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide" // 'slide' from bottom feels more natural
      statusBarTranslucent
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <MaterialCommunityIcons name="wifi-off" style={styles.icon} />
          <View style={styles.textContainer}>
              <Text style={styles.title}>You’re Offline</Text>
              <Text style={styles.subtitle}>
                Please check your internet connection.
              </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default OfflineModal;
