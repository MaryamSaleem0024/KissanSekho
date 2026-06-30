import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius } from '@/constants/theme';

export function LanguageToggle() {
  const { language, toggleLanguage } = useApp();
  const bg = useThemeColor({}, 'surfaceAlt');
  const activeBg = useThemeColor({}, 'primary');

  return (
    <View style={[styles.wrap, { backgroundColor: bg }]}>
      <Pressable
        style={[styles.seg, language === 'en' && { backgroundColor: activeBg }]}
        onPress={() => language !== 'en' && toggleLanguage()}
        accessibilityRole="button"
        accessibilityLabel="Switch to English"
      >
        <Text style={[styles.label, language === 'en' && styles.labelActive]}>EN</Text>
      </Pressable>
      <Pressable
        style={[styles.seg, language === 'ur' && { backgroundColor: activeBg }]}
        onPress={() => language !== 'ur' && toggleLanguage()}
        accessibilityRole="button"
        accessibilityLabel="Switch to Roman Urdu"
      >
        <Text style={[styles.label, language === 'ur' && styles.labelActive]}>UR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderRadius: Radius.pill,
    padding: 3,
  },
  seg: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: Radius.pill,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5F6B5A',
  },
  labelActive: {
    color: '#fff',
  },
});
