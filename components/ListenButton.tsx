import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Radius } from '@/constants/theme';

export function ListenButton({ text }: { text: string }) {
  const { language } = useApp();
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const [speaking, setSpeaking] = useState(false);

  const handlePress = async () => {
    const isSpeaking = await Speech.isSpeakingAsync();
    if (isSpeaking || speaking) {
      await Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(text, {
      language: language === 'ur' ? 'ur-PK' : 'en-US',
      rate: 0.95,
      pitch: 1.0,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel="Listen to this screen"
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: primary, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <MaterialCommunityIcons
        name={speaking ? 'stop-circle' : 'microphone'}
        size={22}
        color={surface}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 46,
    height: 46,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
