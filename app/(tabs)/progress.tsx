import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Spacing } from '@/constants/theme';

export default function ProgressScreen() {
  const { t, language } = useApp();
  const textMuted = useThemeColor({}, 'textMuted');

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.progress.narration} />
      <View style={styles.body}>
        <MaterialCommunityIcons name="chart-bar" size={56} color={textMuted} />
        <ThemedText type="title" style={styles.title}>{t.progress.title}</ThemedText>
        <ThemedText style={[styles.sub, { color: textMuted }]}>
          {language === 'en'
            ? 'Your learning progress and quiz scores will appear here once you start lessons.'
            : 'Aapki seekhne ki taraqqi aur quiz scores yahan dekhen jab aap sabak shuru karein.'}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  title: { marginTop: Spacing.md },
  sub: { textAlign: 'center', marginTop: Spacing.sm, fontSize: 15, lineHeight: 22 },
});
