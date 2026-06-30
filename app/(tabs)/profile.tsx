import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius, Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const { t, email, logout } = useApp();
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');
  const error = useThemeColor({}, 'error');

  const handleLogout = async () => {
    await logout();
    router.replace('/onboarding/login');
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.profile.narration} />
      <View style={styles.body}>
        <View style={[styles.avatar, { backgroundColor: primary }]}>
          <MaterialCommunityIcons name="account" size={44} color="#fff" />
        </View>
        <ThemedText type="title">{t.profile.title}</ThemedText>

        <View style={[styles.card, { backgroundColor: surface, borderColor: border }]}>
          <ThemedText style={[styles.label, { color: textMuted }]}>
            {t.profile.loggedInAs}
          </ThemedText>
          <ThemedText style={styles.email}>{email}</ThemedText>
        </View>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            { borderColor: error, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <MaterialCommunityIcons name="logout" size={20} color={error} />
          <ThemedText style={[styles.logoutText, { color: error }]}>
            {t.profile.logout}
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
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  card: {
    width: '100%',
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginTop: Spacing.xl,
  },
  label: { fontSize: 13, marginBottom: Spacing.xs },
  email: { fontSize: 16, fontWeight: '600' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  logoutText: { fontSize: 15, fontWeight: '600' },
});
