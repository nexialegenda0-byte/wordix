import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../src/components/Card';
import Button from '../../src/components/Button';
import { getLearnedWords, getQuizResults, getStreak, updateStreak } from '../../src/utils/storage';

export default function HomeScreen() {
  const router = useRouter();
  const [learnedCount, setLearnedCount] = useState(0);
  const [lastScore, setLastScore] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const learned = await getLearnedWords();
        setLearnedCount(learned.length);
        const results = await getQuizResults();
        if (results.length > 0) {
          const last = results[results.length - 1];
          setLastScore(`${last.score}/${last.total}`);
        } else {
          setLastScore(null);
        }
        const s = await updateStreak();
        setStreak(s.count);
      })();
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.brand}>Wordix</Text>
            <Text style={styles.overline}>UZBEK → ENGLISH</Text>
            <Text testID="home-title" style={styles.title}>
              Ingliz tilini{'\n'}oson o‘rganing
            </Text>
          </View>
          <View testID="streak-badge" style={styles.streakBadge}>
            <Ionicons name="flame" size={18} color="#FF6B35" />
            <Text style={styles.streakText}>{streak}</Text>
          </View>
        </View>

        <Text style={styles.description}>
          Har kuni yangi so‘zlarni o‘rganing, qiziqarli testlar bilan bilimlaringizni sinab ko‘ring va o‘sishingizni kuzating.
        </Text>

        <View style={styles.heroWrap}>
          <Image
            source={{ uri: 'https://static.prod-images.emergentagent.com/jobs/91a91f8f-65fe-4528-89d8-bdea8afb6bc3/images/ea276751e811d2160f23559efba1fe551cd24d1609f817f0883fccc1c0f057ff.png' }}
            style={styles.hero}
            resizeMode="contain"
          />
        </View>

        <View style={styles.statsGrid}>
          <Card testID="stat-learned" style={styles.statCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#EFF4FF' }]}>
              <Ionicons name="book-outline" size={20} color="#0047FF" />
            </View>
            <Text style={styles.statValue}>{learnedCount}</Text>
            <Text style={styles.statLabel}>O‘rganilgan so‘zlar</Text>
          </Card>

          <Card testID="stat-last-score" style={styles.statCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#E6FFED' }]}>
              <Ionicons name="trophy-outline" size={20} color="#00C853" />
            </View>
            <Text style={styles.statValue}>{lastScore ?? '—'}</Text>
            <Text style={styles.statLabel}>Oxirgi test</Text>
          </Card>
        </View>

        <Button
          testID="boshlash-button"
          title="Boshlash"
          onPress={() => router.push('/lessons')}
          style={styles.startBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  overline: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 2,
    marginBottom: 6,
  },
  brand: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0047FF',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#0F172A',
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4EC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  streakText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FF6B35',
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 20,
  },
  heroWrap: {
    alignItems: 'center',
    marginVertical: 8,
  },
  hero: {
    width: '100%',
    height: 200,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    padding: 18,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  startBtn: {
    marginTop: 4,
  },
});
