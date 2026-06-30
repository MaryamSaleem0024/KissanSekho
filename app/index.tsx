import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius, Spacing } from '@/constants/theme';

export default function SplashScreen() {
  const { t, isLoading, email, isOnboarded } = useApp();
  const primary = useThemeColor({}, 'primary');
  const accent = useThemeColor({}, 'accent');

  useEffect(() => {
    if (isLoading) return;
    const timeout = setTimeout(() => {
      if (isOnboarded && email) {
        router.replace('/(tabs)');
      } else if (email) {
        router.replace('/onboarding/language');
      } else {
        router.replace('/onboarding/login');
      }
    }, 1600);
    return () => clearTimeout(timeout);
  }, [isLoading, email, isOnboarded]);

  const handlePress = () => {
    if (isLoading) return;
    if (isOnboarded && email) router.replace('/(tabs)');
    else if (email) router.replace('/onboarding/language');
    else router.replace('/onboarding/login');
  };

  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <View style={[styles.logo, { backgroundColor: primary }]}>
        <MaterialCommunityIcons name="sprout" size={56} color="#fff" />
      </View>
      <ThemedText type="title" style={styles.title}>
        {t.appName}
      </ThemedText>
      <ThemedText style={{ color: accent }}>{t.appTagline}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.xs,
  },
});
