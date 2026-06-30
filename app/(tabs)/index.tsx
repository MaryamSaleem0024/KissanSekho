import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { CROPS } from '@/constants/cropData';
import { Radius, Spacing } from '@/constants/theme';

export default function DashboardScreen() {
  const { t, language, email } = useApp();
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const surfaceAlt = useThemeColor({}, 'surfaceAlt');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');
  const accent = useThemeColor({}, 'accent');

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.dashboard.narration} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View>
          <ThemedText style={[styles.greeting, { color: textMuted }]}>
            {t.dashboard.greeting}
          </ThemedText>
          <ThemedText type="title">{t.dashboard.welcomeBack}</ThemedText>
          {email ? (
            <ThemedText style={[styles.email, { color: textMuted }]}>{email}</ThemedText>
          ) : null}
        </View>

        <View style={[styles.hero, { backgroundColor: primary }]}>
          <MaterialCommunityIcons name="sprout" size={40} color="#fff" />
          <View style={styles.heroText}>
            <ThemedText style={styles.heroTitle}>{t.appName}</ThemedText>
            <ThemedText style={styles.heroSub}>{t.appTagline}</ThemedText>
          </View>
        </View>

        <View style={styles.row}>
          <Pressable
            style={[styles.actionCard, { backgroundColor: surface, borderColor: border }]}
            onPress={() => router.push('/crop/wheat')}
          >
            <MaterialCommunityIcons name="school" size={28} color={primary} />
            <ThemedText style={styles.actionLabel}>{t.dashboard.learn}</ThemedText>
          </Pressable>
          <Pressable
            style={[styles.actionCard, { backgroundColor: surface, borderColor: border }]}
            onPress={() => router.push('/(tabs)/chatbot')}
          >
            <MaterialCommunityIcons name="robot" size={28} color={accent} />
            <ThemedText style={styles.actionLabel}>{t.dashboard.askAI}</ThemedText>
          </Pressable>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          {t.dashboard.yourCrops}
        </ThemedText>
        <View style={styles.crops}>
          {CROPS.map((crop) => (
            <Pressable
              key={crop.id}
              style={[styles.cropCard, { backgroundColor: surfaceAlt, borderColor: border }]}
              onPress={() => router.push(`/crop/${crop.id}`)}
            >
              <MaterialCommunityIcons name={crop.icon} size={30} color={primary} />
              <ThemedText style={styles.cropName}>
                {language === 'en' ? crop.en : crop.ur}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  greeting: {
    fontSize: 14,
    marginTop: Spacing.sm,
  },
  email: {
    fontSize: 13,
    marginTop: 2,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginTop: Spacing.md,
  },
  heroText: { flex: 1 },
  heroTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  heroSub: {
    color: '#E8F5E9',
    fontSize: 13,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 1,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    marginTop: Spacing.sm,
  },
  crops: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  cropCard: {
    width: '47%',
    flexGrow: 1,
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 1,
  },
  cropName: {
    fontSize: 15,
    fontWeight: '600',
  },
});
