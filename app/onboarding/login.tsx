import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius, Spacing } from '@/constants/theme';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const { t, loginWithEmail } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');
  const errorColor = useThemeColor({}, 'error');

  const handleSubmit = async () => {
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError(t.login.errorInvalid);
      return;
    }
    setError('');
    await loginWithEmail(trimmed);
    router.replace('/onboarding/language');
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.login.narration} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <View style={styles.body}>
          <View style={[styles.logo, { backgroundColor: primary }]}>
            <MaterialCommunityIcons name="sprout" size={40} color="#fff" />
          </View>
          <ThemedText type="title">{t.login.title}</ThemedText>
          <ThemedText style={[styles.subtitle, { color: textMuted }]}>
            {t.login.subtitle}
          </ThemedText>

          <ThemedText style={styles.label}>{t.login.emailLabel}</ThemedText>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t.login.emailPlaceholder}
            placeholderTextColor={textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.input,
              { backgroundColor: surface, borderColor: border, color: '#1F2A1D' },
              error ? { borderColor: errorColor } : null,
            ]}
          />
          {error ? (
            <ThemedText style={[styles.error, { color: errorColor }]}>{error}</ThemedText>
          ) : null}

          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: primary, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <ThemedText style={styles.buttonText}>{t.login.button}</ThemedText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: 16,
  },
  error: {
    marginTop: Spacing.sm,
    fontSize: 13,
  },
  button: {
    marginTop: Spacing.xl,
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
