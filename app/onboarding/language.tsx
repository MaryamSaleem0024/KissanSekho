import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius, Spacing } from '@/constants/theme';
import type { Language } from '@/constants/i18n';

export default function LanguageScreen() {
  const { t, language, setLanguage, completeOnboarding } = useApp();
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
  };

  const handleContinue = async () => {
    await completeOnboarding();
    router.replace('/(tabs)');
  };

  const options: { lang: Language; label: string; sub: string }[] = [
    { lang: 'en', label: t.language.english, sub: 'English' },
    { lang: 'ur', label: t.language.urdu, sub: 'Roman Urdu' },
  ];

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.language.narration} />
      <View style={styles.body}>
        <View style={[styles.logo, { backgroundColor: primary }]}>
          <MaterialCommunityIcons name="translate" size={36} color="#fff" />
        </View>
        <ThemedText type="title">{t.language.title}</ThemedText>
        <ThemedText style={[styles.subtitle, { color: textMuted }]}>
          {t.language.subtitle}
        </ThemedText>

        <View style={styles.options}>
          {options.map((opt) => {
            const selected = language === opt.lang;
            return (
              <Pressable
                key={opt.lang}
                onPress={() => handleSelect(opt.lang)}
                style={[
                  styles.option,
                  { backgroundColor: surface, borderColor: selected ? primary : border },
                ]}
              >
                <View>
                  <ThemedText style={styles.optionLabel}>{opt.label}</ThemedText>
                  <ThemedText style={[styles.optionSub, { color: textMuted }]}>
                    {opt.sub}
                  </ThemedText>
                </View>
                <MaterialCommunityIcons
                  name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={26}
                  color={selected ? primary : border}
                />
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={handleContinue}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <ThemedText style={styles.buttonText}>{t.common.continue}</ThemedText>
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
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  subtitle: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
    fontSize: 15,
  },
  options: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  optionLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  optionSub: {
    fontSize: 13,
    marginTop: 2,
  },
  button: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
