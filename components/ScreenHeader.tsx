import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LanguageToggle } from '@/components/LanguageToggle';
import { ListenButton } from '@/components/ListenButton';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Spacing } from '@/constants/theme';

export function ScreenHeader({
  narrationText,
  rightSlot,
}: {
  narrationText: string;
  rightSlot?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const bg = useThemeColor({}, 'background');

  return (
    <View style={[styles.header, { backgroundColor: bg, paddingTop: insets.top + Spacing.sm }]}>
      <LanguageToggle />
      <View style={styles.right}>
        {rightSlot}
        <ListenButton text={narrationText} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
});
