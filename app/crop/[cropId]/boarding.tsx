import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp, type ExperienceLevel } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { CROPS } from '@/constants/cropData';
import { Radius, Spacing } from '@/constants/theme';

const LEVELS: { key: ExperienceLevel; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  { key: 'beginner', icon: 'seed' },
  { key: 'intermediate', icon: 'sprout' },
  { key: 'expert', icon: 'tree' },
];

export default function CropBoardingScreen() {
  const { cropId } = useLocalSearchParams<{ cropId: string }>();
  const { t, language, setCropExperience } = useApp();
  const [selected, setSelected] = useState<ExperienceLevel | null>(null);

  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');

  const crop = CROPS.find((c) => c.id === cropId);
  const cropName = language === 'en' ? crop?.en ?? cropId : crop?.ur ?? cropId;

  const handleSave = async () => {
    if (!selected || !cropId) return;
    await setCropExperience(cropId, selected);
    router.replace(`/crop/${cropId}`);
  };

  const handleSkip = () => {
    router.replace(`/crop/${cropId}`);
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.cropBoarding.narration} />
      <View style={styles.body}>
        <View style={[styles.iconWrap, { backgroundColor: primary }]}>
          <MaterialCommunityIcons
            name={crop?.icon as never ?? 'sprout'}
            size={40}
            color="#fff"
          />
        </View>

        <ThemedText type="title">{t.cropBoarding.title.replace('{crop}', cropName)}</ThemedText>
        <ThemedText style={[styles.subtitle, { color: textMuted }]}>
          {t.cropBoarding.subtitle}
        </ThemedText>

        <View style={styles.levels}>
          {LEVELS.map((lvl) => {
            const active = selected === lvl.key;
            return (
              <Pressable
                key={lvl.key}
                onPress={() => setSelected(lvl.key)}
                style={[
                  styles.card,
                  { backgroundColor: surface, borderColor: active ? primary : border },
                ]}
              >
                <MaterialCommunityIcons
                  name={lvl.icon}
                  size={32}
                  color={active ? primary : textMuted}
                />
                <ThemedText style={[styles.cardLabel, active && { color: primary }]}>
                  {t.cropBoarding[lvl.key]}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={handleSave}
          disabled={!selected}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: primary, opacity: selected ? (pressed ? 0.85 : 1) : 0.4 },
          ]}
        >
          <ThemedText style={styles.buttonText}>{t.cropBoarding.save}</ThemedText>
        </Pressable>

        <Pressable onPress={handleSkip} style={styles.skip}>
          <ThemedText style={[styles.skipText, { color: textMuted }]}>
            {t.cropBoarding.skip}
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    alignItems: 'center',
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  subtitle: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
    fontSize: 15,
    textAlign: 'center',
  },
  levels: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderWidth: 2,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  cardLabel: { fontSize: 17, fontWeight: '600' },
  button: {
    width: '100%',
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  skip: { marginTop: Spacing.md, paddingVertical: Spacing.sm },
  skipText: { fontSize: 14 },
});
