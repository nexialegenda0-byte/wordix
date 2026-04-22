import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import Card from '../../src/components/Card';
import Button from '../../src/components/Button';
import { VOCAB } from '../../src/data/vocab';
import { getLearnedWords, addLearnedWord } from '../../src/utils/storage';

export default function LessonsScreen() {
  const [learned, setLearned] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const list = await getLearnedWords();
        setLearned(list);
      })();
    }, [])
  );

  const handleLearn = async (word: string) => {
    const updated = await addLearnedWord(word);
    setLearned(updated);
  };

  const handleSpeak = (word: string) => {
    Speech.stop();
    Speech.speak(word, { language: 'en-US', rate: 0.9 });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.overline}>BUGUNGI DARS</Text>
        <Text style={styles.title}>So‘zlarni o‘rganing</Text>
        <Text style={styles.subtitle}>
          Har bir kartadagi so‘zni tinglang, takrorlang va "O‘rganildi" tugmasini bosing.
        </Text>

        {VOCAB.map((item, index) => {
          const isLearned = learned.includes(item.en);
          return (
            <Card key={item.en} testID={`lesson-card-${index}`} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.indexText}>{String(index + 1).padStart(2, '0')}</Text>
                <TouchableOpacity
                  testID={`tts-button-${index}`}
                  onPress={() => handleSpeak(item.en)}
                  style={styles.ttsBtn}
                  activeOpacity={0.7}
                >
                  <Ionicons name="volume-high" size={20} color="#0047FF" />
                </TouchableOpacity>
              </View>

              <Text style={styles.englishWord}>{item.en}</Text>
              <Text style={styles.uzbekWord}>{item.uz}</Text>

              <View style={styles.exampleBox}>
                <Text style={styles.exampleEn}>“{item.example}”</Text>
                <Text style={styles.exampleUz}>{item.exampleUz}</Text>
              </View>

              {isLearned ? (
                <View testID={`learned-badge-${index}`} style={styles.learnedBadge}>
                  <Ionicons name="checkmark-circle" size={18} color="#00C853" />
                  <Text style={styles.learnedText}>O‘rganilgan</Text>
                </View>
              ) : (
                <Button
                  testID={`learn-button-${index}`}
                  title="O‘rganildi"
                  variant="success"
                  onPress={() => handleLearn(item.en)}
                />
              )}
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F9FC' },
  content: { padding: 20, paddingBottom: 40 },
  overline: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 2,
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 20,
  },
  card: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  indexText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#CBD5E1',
    letterSpacing: 1,
  },
  ttsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  englishWord: {
    fontSize: 34,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  uzbekWord: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0047FF',
    marginTop: 2,
    marginBottom: 14,
  },
  exampleBox: {
    backgroundColor: '#F7F9FC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  exampleEn: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#334155',
    marginBottom: 4,
  },
  exampleUz: {
    fontSize: 13,
    color: '#64748B',
  },
  learnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#E6FFED',
    paddingVertical: 14,
    borderRadius: 16,
  },
  learnedText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#00AA44',
  },
});
