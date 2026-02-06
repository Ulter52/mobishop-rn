import React from 'react';
import { View, Text, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
import useStyles from './useStyles';
import { useTheme } from '@react-navigation/native';
import OptimizedScene from '@components/optimizedScene';
import { useAppSelector } from '@store/hooks';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';
import { selectSettings } from '@src/store/slices/settings.slice';

const ContactUs = () => {
  const styles = useStyles();
  const { colors } = useTheme();

  const { support, links, loading } = useAppSelector(selectSettings);
  const supportDetails = support || {};
  const linkDetails = links || {};

  const handleEmail = () => {
    // Use `support_email`
    if (supportDetails.support_email) {
      Linking.openURL(`mailto:${supportDetails.support_email}`);
    }
  };

  const handlePhoneCall = () => {
    // Use `support_phone`
    if (supportDetails.support_phone) {
      Linking.openURL(`tel:${supportDetails.support_phone}`);
    }
  };

  const handleWhatsApp = () => {
    // Use `support_whatsapp`
    if (supportDetails.support_whatsapp) {
      Linking.openURL(`https://wa.me/${supportDetails.support_whatsapp.replace(/\s+/g, '')}`);
    }
  };

  const handleFacebook = () => {
    if (linkDetails.facebook_url) {
      Linking.openURL(linkDetails.facebook_url);
    }
  };

  const handleInstagram = () => {
    if (linkDetails.instagram_url) {
      Linking.openURL(linkDetails.instagram_url);
    }
  };

  return (
    <>
      <DynamicHeader background={{ type: 'solid', color: colors.primary }}>
        <CommonHeader title="Contact Us" />
      </DynamicHeader>
      <OptimizedScene loading={loading}>
        <View style={styles.container}>
          <View style={styles.contactItem}>
            {supportDetails.support_phone && (
              <TouchableOpacity style={styles.button} onPress={handlePhoneCall}>
                <Text style={styles.buttonText}>Call Us: {supportDetails.support_phone}</Text>
              </TouchableOpacity>
            )}

            {supportDetails.support_email && (
              <TouchableOpacity style={styles.button} onPress={handleEmail}>
                <Text style={styles.buttonText}>
                  Email Us: {supportDetails.support_email}
                </Text>
              </TouchableOpacity>
            )}

            {supportDetails.support_whatsapp && (
              <TouchableOpacity style={styles.button} onPress={handleWhatsApp}>
                <Text style={styles.buttonText}>WhatsApp: {supportDetails.support_whatsapp}</Text>
              </TouchableOpacity>
            )}

            {linkDetails.facebook_url && (
              <TouchableOpacity style={styles.button} onPress={handleFacebook}>
                <Text style={styles.buttonText}>Facebook</Text>
              </TouchableOpacity>
            )}

            {linkDetails.instagram_url && (
              <TouchableOpacity style={styles.button} onPress={handleInstagram}>
                <Text style={styles.buttonText}>Instagram</Text>
              </TouchableOpacity>
            )}

            {supportDetails.address && (
              <Text style={styles.address}>
                Address: {supportDetails.address}
              </Text>
            )}
          </View>
        </View>
      </OptimizedScene>
    </>
  );
};

export default ContactUs;
