import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { strings, type Language, type StringTree } from '@/constants/i18n';

const STORAGE_KEYS = {
  email: '@kissan_sekho/email',
  language: '@kissan_sekho/language',
  onboarded: '@kissan_sekho/onboarded',
} as const;

export type ExperienceLevel = 'beginner' | 'intermediate' | 'expert';

const CROP_EXPERIENCE_KEY = '@kissan_sekho/crop_experience';

type AppContextValue = {
  email: string | null;
  language: Language;
  isOnboarded: boolean;
  isLoading: boolean;
  t: StringTree;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  loginWithEmail: (email: string) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  logout: () => Promise<void>;
  getCropExperience: (cropId: string) => Promise<ExperienceLevel | null>;
  setCropExperience: (cropId: string, level: ExperienceLevel) => Promise<void>;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [language, setLanguageState] = useState<Language>('en');
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [storedEmail, storedLang, storedOnboarded] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.email),
          AsyncStorage.getItem(STORAGE_KEYS.language),
          AsyncStorage.getItem(STORAGE_KEYS.onboarded),
        ]);
        if (storedEmail) setEmail(storedEmail);
        if (storedLang === 'en' || storedLang === 'ur') setLanguageState(storedLang);
        if (storedOnboarded === 'true') setIsOnboarded(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem(STORAGE_KEYS.language, lang).catch(() => {});
  };

  const toggleLanguage = () => setLanguage(language === 'en' ? 'ur' : 'en');

  const loginWithEmail = async (value: string) => {
    await AsyncStorage.setItem(STORAGE_KEYS.email, value);
    setEmail(value);
  };

  const completeOnboarding = async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.onboarded, 'true');
    setIsOnboarded(true);
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([STORAGE_KEYS.email, STORAGE_KEYS.onboarded]);
    setEmail(null);
    setIsOnboarded(false);
  };

  const getCropExperience = async (cropId: string): Promise<ExperienceLevel | null> => {
    try {
      const raw = await AsyncStorage.getItem(CROP_EXPERIENCE_KEY);
      if (raw) {
        const map = JSON.parse(raw) as Record<string, ExperienceLevel>;
        return map[cropId] ?? null;
      }
    } catch {}
    return null;
  };

  const setCropExperience = async (cropId: string, level: ExperienceLevel) => {
    try {
      const raw = await AsyncStorage.getItem(CROP_EXPERIENCE_KEY);
      const map = raw ? (JSON.parse(raw) as Record<string, ExperienceLevel>) : {};
      map[cropId] = level;
      await AsyncStorage.setItem(CROP_EXPERIENCE_KEY, JSON.stringify(map));
    } catch {}
  };

  const value = useMemo<AppContextValue>(
    () => ({
      email,
      language,
      isOnboarded,
      isLoading,
      t: strings[language],
      setLanguage,
      toggleLanguage,
      loginWithEmail,
      completeOnboarding,
      logout,
      getCropExperience,
      setCropExperience,
    }),
    [email, language, isOnboarded, isLoading]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
