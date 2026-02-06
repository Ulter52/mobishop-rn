// Privacy.tsx
import React, { useEffect, useState } from 'react';
import RenderHTML from 'react-native-render-html';
import { useTheme, useNavigation } from '@react-navigation/native';
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import OptimizedScene from '@components/optimizedScene';
import useCommonStyles from '@config/useCommonStyles';
import { useAppSelector } from '@store/hooks';
import useScale from '@utils/useScale';
import useStyles from './useStyles'; // Import useStyles
import Values from '@config/values';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';
import { selectSettings } from '@src/store/slices/settings.slice'; // 1. Import the specific selector

const Privacy = () => {
  const { colors } = useTheme();
  const styles = useStyles(); // Get styles from useStyles
  const commonStyles = useCommonStyles();
  const { ms } = useScale();
  const { goBack } = useNavigation();

  // --- 2. GET SETTINGS FROM REDUX ---
  const { links, loading: settingsLoading } = useAppSelector(selectSettings);
  const privacyUrl = links?.privacy_url;

  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrivacyPolicy = async () => {
      // --- 3. CHECK IF THE URL EXISTS ---
      if (!privacyUrl) {
        setError('Privacy Policy URL not configured.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(privacyUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch content (Status: ${response.status})`);
        }
        const text = await response.text();
        setHtmlContent(text);
      } catch (err: any) {
        setError(err.message || 'An error occurred while fetching content.');
      } finally {
        setLoading(false);
      }
    };

    // Only run the fetch logic after the settings have been loaded.
    if (!settingsLoading) {
        fetchPrivacyPolicy();
    }
  }, [privacyUrl, settingsLoading]); // Re-run if the URL or settings loading state changes

  const renderBody = () => {
    // Show a loader while fetching either settings or the HTML content
    if (loading || settingsLoading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      );
    }

    // Show an error if fetching failed or URL was missing
    if (error) {
      return (
        <View style={styles.centered}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      );
    }

    // Render the HTML content
    return (
      <View style={styles.Container}>
        <ScrollView style={styles.scrollViewContainer} showsVerticalScrollIndicator={false}>
          <RenderHTML
            contentWidth={styles.width - ms(Values.CONTAINER_PADDING) * 2}
            ignoredDomTags={['script', 'style', 'iframe']}
            source={{ html: htmlContent }}
            tagsStyles={{
              p: { color: colors.text },
              li: { color: colors.text },
              span: { color: colors.text },
              div: { color: colors.text },
              // Add more tags as needed for better styling
              h1: { color: colors.pageHead, fontSize: ms(22) },
              h2: { color: colors.pageHead, fontSize: ms(20) },
              a: { color: colors.primary, textDecorationLine: 'none' },
            }}
          />
        </ScrollView>
      </View>
    );
  };

  return (
    <>
      <DynamicHeader background={{ type: 'solid', color: colors.primary }}>
        <CommonHeader title="Privacy Policy" />
      </DynamicHeader>
      <OptimizedScene>
        {renderBody()}
      </OptimizedScene>
    </>
  );
};

export default Privacy;
