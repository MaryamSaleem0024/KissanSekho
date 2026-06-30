import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Keyboard, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenHeader } from '@/components/ScreenHeader';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/context/AppContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { sendMessage, summarizeConversation, type ChatResponse } from '@/services/chat';
import { Radius, Spacing } from '@/constants/theme';

type Role = 'user' | 'bot';
type Message = {
  id: string;
  role: Role;
  text: string;
} & Partial<ChatResponse>;

const SUM_THRESHOLD = 8;
const STORAGE_KEY = (email: string) => `@kissan_sekho/chat_${email}`;

export default function ChatbotScreen() {
  const { t, language, email } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [summary, setSummary] = useState('');
  const [summarizedUpTo, setSummarizedUpTo] = useState(0);
  const [summarizing, setSummarizing] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hide = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => {
      setKeyboardHeight(0);
    });
    return () => { show.remove(); hide.remove(); };
  }, []);

  useEffect(() => {
    if (!email) return;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY(email));
        if (raw) {
          const saved = JSON.parse(raw);
          if (saved.language === language) {
            setMessages(saved.messages ?? []);
            setSummary(saved.summary ?? '');
            setSummarizedUpTo(saved.summarizedUpTo ?? 0);
          }
        }
      } finally {
        setLoaded(true);
      }
    })();
  }, [email, language]);

  useEffect(() => {
    if (!loaded || !email) return;
    AsyncStorage.setItem(
      STORAGE_KEY(email),
      JSON.stringify({ messages, summary, summarizedUpTo, language }),
    ).catch(() => {});
  }, [messages, summary, summarizedUpTo, loaded, email, language]);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length]);

  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const surfaceAlt = useThemeColor({}, 'surfaceAlt');
  const border = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'textMuted');
  const text = useThemeColor({}, 'text');
  const errorColor = useThemeColor({}, 'error');

  const recentHistory = useCallback(() => {
    return messages
      .slice(summarizedUpTo)
      .filter((m) => m.role === 'user' || m.role === 'bot')
      .map((m) => ({
        role: m.role === 'bot' ? 'assistant' as const : 'user' as const,
        content: m.role === 'user' ? m.text : `Answer: ${m.answer ?? m.text}\nWhy: ${m.why}\nNext: ${m.next}`,
      }));
  }, [messages, summarizedUpTo]);

  const buildSummary = useCallback(async (startIdx: number, endIdx: number) => {
    const slice = messages.slice(startIdx, endIdx);
    const history = slice.map((m) => ({
      role: m.role === 'bot' ? 'assistant' as const : 'user' as const,
      content: m.role === 'user' ? m.text : `Answer: ${m.answer ?? m.text} | Why: ${m.why} | Next: ${m.next}`,
    }));

    setSummarizing(true);
    try {
      const newSummary = await summarizeConversation(history, language);
      setSummary((prev) => (prev ? `${prev}\n\n${newSummary}` : newSummary));
      setSummarizedUpTo(endIdx);
    } catch {
      // silent
    } finally {
      setSummarizing(false);
    }
  }, [messages, language]);

  const handleSend = async (retryMsgId?: string) => {
    const question = retryMsgId
      ? messages.find((m) => m.id === retryMsgId)?.text ?? input.trim()
      : input.trim();
    if (!question || sending) return;

    setInput('');
    setError(null);

    const userMsgId = Date.now().toString();
    const botMsgId = (Date.now() + 1).toString();
    const userMsg: Message = { id: userMsgId, role: 'user', text: question };

    if (!retryMsgId) {
      setMessages((prev) => [...prev, userMsg]);
    }

    setSending(true);

    try {
      const res = await sendMessage({
        question,
        language,
        summary,
        conversationHistory: recentHistory(),
      });

      const finalMsg: Message = {
        id: botMsgId,
        role: 'bot',
        text: res.answer,
        answer: res.answer,
        why: res.why,
        next: res.next,
      };

      setMessages((prev) => {
        const withBot = retryMsgId
          ? prev.filter((m) => m.id !== retryMsgId + '_err').concat(finalMsg)
          : [...prev, finalMsg];
        return withBot;
      });
      setError(null);

      const unsummarized = messages.slice(summarizedUpTo).filter((m) => m.role === 'user').length + 1;
      if (!summarizing && unsummarized >= SUM_THRESHOLD) {
        const upper = messages.length - 3;
        if (summarizedUpTo < upper) {
          buildSummary(summarizedUpTo, upper);
        }
      }
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : t.chatbot.error;
      setError(errMsg);
    } finally {
      setSending(false);
    }
  };

  const speakText = (text: string) => {
    Speech.speak(text, {
      language: language === 'ur' ? 'ur-PK' : 'en-US',
      rate: 0.95,
    });
  };

  const clearConversation = () => {
    if (messages.length === 0) return;
    Alert.alert(
      language === 'ur' ? 'Baat-cheet saf karein' : 'Clear conversation',
      language === 'ur' ? 'Kya aap sab messages hata dena chahte hain?' : 'Remove all messages?',
      [
        { text: language === 'ur' ? 'Mansookh karein' : 'Cancel', style: 'cancel' },
        {
          text: language === 'ur' ? 'Hata dein' : 'Clear',
          style: 'destructive',
          onPress: () => {
            setMessages([]);
            setSummary('');
            setSummarizedUpTo(0);
            if (email) {
              AsyncStorage.removeItem(STORAGE_KEY(email)).catch(() => {});
            }
          },
        },
      ],
    );
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === 'user';

    return (
      <View style={[styles.msgRow, isUser ? styles.userRow : styles.botRow]}>
        {!isUser && (
          <View style={[styles.avatar, { backgroundColor: surfaceAlt, borderColor: border }]}>
            <MaterialCommunityIcons name="robot" size={18} color={primary} />
          </View>
        )}
        <View style={[styles.msgBubble, isUser ? styles.userBubble : styles.botBubble]}>
          {!isUser ? (
              <View>
                <View style={styles.ansHeader}>
                  <ThemedText style={styles.ansLabel}>Answer</ThemedText>
                  <Pressable onPress={() => speakText(item.answer ?? item.text)} style={styles.speaker}>
                    <MaterialCommunityIcons name="volume-high" size={16} color={textMuted} />
                  </Pressable>
                </View>
                <ThemedText style={styles.ansText}>{item.answer ?? item.text}</ThemedText>

                {item.why ? (
                  <>
                    <View style={[styles.separator, { backgroundColor: border }]} />
                    <ThemedText style={styles.whyLabel}>Why it matters</ThemedText>
                    <ThemedText style={styles.ansText}>{item.why}</ThemedText>
                  </>
                ) : null}

                {item.next ? (
                  <>
                    <View style={[styles.separator, { backgroundColor: border }]} />
                    <ThemedText style={styles.nextLabel}>What to do next</ThemedText>
                    <ThemedText style={styles.ansText}>{item.next}</ThemedText>
                  </>
                ) : null}
              </View>
            ) : (
            <ThemedText style={styles.userText}>{item.text}</ThemedText>
          )}
        </View>
        {isUser && (
          <View style={[styles.avatar, { backgroundColor: primary }]}>
            <MaterialCommunityIcons name="account" size={18} color="#fff" />
          </View>
        )}
      </View>
    );
  };

  if (!loaded) {
    return (
      <View style={styles.flex}>
      <ScreenHeader
        narrationText={t.chatbot.narration}
        rightSlot={
          messages.length > 0 ? (
            <Pressable onPress={clearConversation} style={styles.clearBtn}>
              <MaterialCommunityIcons name="delete-outline" size={20} color={textMuted} />
            </Pressable>
          ) : null
        }
      />
        <View style={styles.empty}>
          <ActivityIndicator size="large" color={primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <ScreenHeader narrationText={t.chatbot.narration} />
      <View style={styles.flex}>
        {messages.length === 0 && !sending ? (
          <View style={styles.empty}>
            <MaterialCommunityIcons name="robot" size={56} color={textMuted} />
            <ThemedText type="subtitle" style={styles.emptyTitle}>{t.chatbot.title}</ThemedText>
            <ThemedText style={[styles.emptySub, { color: textMuted }]}>
              {t.chatbot.placeholder}
            </ThemedText>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(m) => m.id}
            renderItem={renderMessage}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
            ListFooterComponent={
              sending ? (
                <View style={styles.typingRow}>
                  <View style={[styles.avatar, { backgroundColor: surfaceAlt, borderColor: border }]}>
                    <MaterialCommunityIcons name="robot" size={18} color={primary} />
                  </View>
                  <View style={[styles.typingBubble, { backgroundColor: '#F1EDE2' }]}>
                    <ActivityIndicator size="small" color={primary} />
                    <ThemedText style={[styles.typingText, { color: textMuted }]}>
                      {t.chatbot.sending}
                    </ThemedText>
                  </View>
                </View>
              ) : null
            }
          />
        )}

        {summarizing ? (
          <View style={[styles.summaryBadge, { backgroundColor: surfaceAlt, borderColor: border }]}>
            <MaterialCommunityIcons name="text-box-check" size={14} color={primary} />
            <ThemedText style={[styles.summaryBadgeText, { color: textMuted }]}>
              Summarizing conversation…
            </ThemedText>
          </View>
        ) : null}

        {error ? (
          <View style={[styles.errorBar, { backgroundColor: errorColor }]}>
            <ThemedText style={styles.errorText}>{error}</ThemedText>
            <Pressable
              onPress={() => {
                const lastUser = [...messages].reverse().find((m) => m.role === 'user');
                if (lastUser) handleSend(lastUser.id);
              }}
              style={styles.retryBtn}
            >
              <ThemedText style={styles.retryText}>{t.chatbot.retry}</ThemedText>
            </Pressable>
          </View>
        ) : null}

        <View style={[styles.inputBar, { backgroundColor: surface, borderTopColor: border, paddingBottom: keyboardHeight || Spacing.sm }]}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder={t.chatbot.placeholder}
            placeholderTextColor={textMuted}
            multiline
            editable={!sending}
            style={[styles.input, { backgroundColor: surfaceAlt, color: text }]}
          />
          <Pressable
            onPress={() => handleSend()}
            disabled={!input.trim() || sending}
            style={[styles.sendBtn, { backgroundColor: input.trim() && !sending ? primary : border }]}
          >
            <MaterialCommunityIcons name="send" size={20} color="#fff" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: { marginTop: Spacing.md },
  emptySub: { textAlign: 'center', marginTop: Spacing.sm, fontSize: 15 },
  msgRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    alignItems: 'flex-end',
  },
  userRow: { justifyContent: 'flex-end' },
  botRow: { justifyContent: 'flex-start' },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  msgBubble: {
    maxWidth: '80%',
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  userBubble: { backgroundColor: '#2E7D32', borderBottomRightRadius: 4 },
  botBubble: { backgroundColor: '#F1EDE2', borderBottomLeftRadius: 4 },
  ansHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ansLabel: { fontSize: 11, fontWeight: '700', color: '#2E7D32', textTransform: 'uppercase' },
  speaker: { padding: 2 },
  ansText: { fontSize: 14, lineHeight: 20, color: '#1F2A1D' },
  separator: { height: 1, marginVertical: Spacing.sm },
  whyLabel: { fontSize: 11, fontWeight: '700', color: '#E0A526', textTransform: 'uppercase', marginBottom: 4 },
  nextLabel: { fontSize: 11, fontWeight: '700', color: '#C62828', textTransform: 'uppercase', marginBottom: 4 },
  userText: { color: '#fff' },
  typingRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderRadius: Radius.md,
    borderBottomLeftRadius: 4,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  typingText: { fontSize: 13 },
  errorBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  errorText: { color: '#fff', fontSize: 13, flex: 1 },
  retryBtn: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.pill,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  retryText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  summaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.xs,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  summaryBadgeText: { fontSize: 11 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === 'ios' ? Spacing.md : Spacing.sm,
    maxHeight: 100,
    fontSize: 15,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtn: {
    padding: 4,
  },
});
