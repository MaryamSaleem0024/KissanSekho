import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { CROPS, CROP_STAGES } from '@/constants/cropData';
import { Radius, Spacing } from '@/constants/theme';

export default function CropDetailsScreen() {
  const { cropId } = useLocalSearchParams<{ cropId: string }>();
  const { t, language, getCropExperience } = useApp();
  const [loading, setLoading] = useState(true);

  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const surfaceAlt = useThemeColor({}, 'surfaceAlt');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');
  const accent = useThemeColor({}, 'accent');

  const crop = CROPS.find((c) => c.id === cropId);
  const stages = CROP_STAGES[cropId ?? ''] ?? [];
  const cropName = language === 'en' ? crop?.en ?? cropId : crop?.ur ?? cropId;

  useFocusEffect(
    useCallback(() => {
      (async () => {
        if (!cropId) return;
        const exp = await getCropExperience(cropId);
        if (!exp) {
          router.replace(`/crop/${cropId}/boarding`);
        } else {
          setLoading(false);
        }
      })();
    }, [cropId, getCropExperience])
  );

  if (loading) return null;

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.cropDetails.narration} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={styles.back}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={primary} />
          </Pressable>
          <View style={[styles.cropIcon, { backgroundColor: surfaceAlt, borderColor: border }]}>
            <MaterialCommunityIcons name={crop?.icon as never ?? 'sprout'} size={28} color={primary} />
          </View>
          <ThemedText type="title" style={styles.cropTitle}>{cropName}</ThemedText>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          {t.cropDetails.lessons}
        </ThemedText>
        <View style={styles.lessons}>
          {stages.map((stage, i) => (
            <Pressable
              key={stage.id}
              style={[styles.lessonCard, { backgroundColor: surface, borderColor: border }]}
            >
              <View style={styles.lessonLeft}>
                <View style={[styles.stepBadge, { backgroundColor: primary }]}>
                  <ThemedText style={styles.stepNum}>{i + 1}</ThemedText>
                </View>
                <View style={styles.lessonInfo}>
                  <ThemedText style={styles.lessonName}>
                    {language === 'en' ? stage.en : stage.ur}
                  </ThemedText>
                  <ThemedText style={[styles.lessonDuration, { color: textMuted }]}>
                    {stage.duration}
                  </ThemedText>
                </View>
              </View>
              <Pressable style={[styles.startBtn, { backgroundColor: surfaceAlt }]}>
                <ThemedText style={{ color: primary, fontWeight: '600', fontSize: 13 }}>
                  {t.cropDetails.startLesson}
                </ThemedText>
              </Pressable>
            </Pressable>
          ))}
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          {t.cropDetails.dailyTips}
        </ThemedText>
        <View style={[styles.tipCard, { backgroundColor: surfaceAlt, borderColor: border }]}>
          <View style={styles.tipRow}>
            <MaterialCommunityIcons name="lightbulb-on" size={22} color={accent} />
            <ThemedText style={styles.tipText}>
              {language === 'en'
                ? `Check soil moisture before irrigating your ${cropName} field.`
                : `${cropName} k khet ko panni dene se pehle mitti ki nami check karein.`}
            </ThemedText>
          </View>
        </View>
        <View style={[styles.tipCard, { backgroundColor: surfaceAlt, borderColor: border }]}>
          <View style={styles.tipRow}>
            <MaterialCommunityIcons name="newspaper" size={22} color={accent} />
            <ThemedText style={styles.tipText}>
              {language === 'en'
                ? `Punjab Agriculture Department recommends preventive spray for ${cropName} this week.`
                : `${cropName} k liye Punjab Agriculture Department hafte mein preventive spray ki tawajja deta hai.`}
            </ThemedText>
          </View>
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
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: Spacing.sm,
  },
  back: {
    padding: Spacing.xs,
  },
  cropIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  cropTitle: { flex: 1 },
  sectionTitle: {
    marginTop: Spacing.md,
  },
  lessons: { gap: Spacing.sm },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  lessonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: { color: '#fff', fontSize: 13, fontWeight: '700' },
  lessonInfo: { flex: 1 },
  lessonName: { fontSize: 15, fontWeight: '600' },
  lessonDuration: { fontSize: 12, marginTop: 2 },
  startBtn: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.pill,
  },
  tipCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  tipRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  tipText: { flex: 1, fontSize: 14, lineHeight: 20 },
});
