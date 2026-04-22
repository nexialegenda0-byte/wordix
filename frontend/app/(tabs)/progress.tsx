import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../src/components/Card';
import ProgressBar from '../../src/components/ProgressBar';
import { getLearnedWords, getQuizResults, getStreak } from '../../src/utils/storage';
import { VOCAB } from '../../src/data/vocab';

export default function ProgressScreen() {
  const [learnedCount, setLearnedCount] = useState(0);
  const [quizzesTaken, setQuizzesTaken] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const learned = await getLearnedWords();
        setLearnedCount(learned.length);

        const results = await getQuizResults();
        setQuizzesTaken(results.length);

        if (results.length > 0) {
          const totalScore = results.reduce((sum, r) => sum + r.score, 0);
          const totalQuestions = results.reduce((sum, r) => sum + r.total, 0);
          setAccuracy(totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0);
        } else {
          setAccuracy(0);
        }

        const s = await getStreak();
        setStreak(s.count);
      })();
    }, [])
  );

  const wordsPct = Math.round((learnedCount / VOCAB.length) * 100);
  const quizGoal = 10;
  const quizzesPct = Math.min(100, Math.round((quizzesTaken / quizGoal) * 100));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.overline}>SIZNING NATIJANGIZ</Text>
        <Text style={styles.title}>Ilgarilash</Text>
        <Text style={styles.subtitle}>
          Siz qanchalik o‘sayotganingizni kuzating va har kuni yaxshilanishga intiling.
        </Text>

        <View style={styles.heroWrap}>
          <Image
            source={{ uri: 'https://static.prod-images.emergentagent.com/jobs/91a91f8f-65fe-4528-89d8-bdea8afb6bc3/images/f20910ae2cffd82befc4a1ce72d710143cdfdf1162c9f709736e9a7aa4c73b9a.png' }}
            style={styles.hero}
            resizeMode="contain"
          />
        </View>

        <Card testID="progress-learned-card" style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconBox, { backgroundColor: '#EFF4FF' }]}>
              <Ionicons name="book" size={20} color="#0047FF" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.metricLabel}>O‘rganilgan so‘zlar</Text>
              <Text style={styles.metricHint}>Jami {VOCAB.length} so‘zdan</Text>
            </View>
            <Text style={styles.metricValue}>{learnedCount}</Text>
          </View>
          <ProgressBar value={wordsPct} height={10} testID="progress-bar-words" />
          <Text style={styles.percentLabel}>{wordsPct}%</Text>
        </Card>

        <Card testID="progress-accuracy-card" style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconBox, { backgroundColor: '#E6FFED' }]}>
              <Ionicons name="checkmark-done" size={20} color="#00C853" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.metricLabel}>To‘g‘ri javoblar</Text>
              <Text style={styles.metricHint}>O‘rtacha aniqlik</Text>
            </View>
            <Text style={styles.metricValue}>{accuracy}%</Text>
          </View>
          <ProgressBar value={accuracy} height={10} testID="progress-bar-accuracy" />
          <Text style={styles.percentLabel}>{accuracy}% aniqlik</Text>
        </Card>

        <Card testID="progress-quizzes-card" style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF4EC' }]}>
              <Ionicons name="ribbon" size={20} color="#FF6B35" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.metricLabel}>Barcha testlar</Text>
              <Text style={styles.metricHint}>Maqsad: {quizGoal} ta</Text>
            </View>
            <Text style={styles.metricValue}>{quizzesTaken}</Text>
          </View>
          <ProgressBar value={quizzesPct} height={10} testID="progress-bar-quizzes" />
          <Text style={styles.percentLabel}>{quizzesPct}%</Text>
        </Card>

        <Card testID="progress-streak-card" style={[styles.metricCard, styles.streakCard]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconBox, { backgroundColor: '#FFFFFF' }]}>
              <Ionicons name="flame" size={20} color="#FF6B35" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.metricLabel, { color: '#FFFFFF' }]}>Kunlik seriya</Text>
              <Text style={[styles.metricHint, { color: 'rgba(255,255,255,0.8)' }]}>
                {streak > 0 ? 'Davom eting!' : 'Bugun boshlang!'}
              </Text>
            </View>
            <Text style={[styles.metricValue, { color: '#FFFFFF' }]}>{streak} 🔥</Text>
          </View>
        </Card>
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
    marginBottom: 12,
    lineHeight: 20,
  },
  heroWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },
  hero: {
    width: '100%',
    height: 180,
  },
  metricCard: {
    marginBottom: 14,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  metricHint: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
  },
  percentLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 8,
    textAlign: 'right',
  },
  streakCard: {
    backgroundColor: '#0047FF',
    borderColor: '#0047FF',
  },
});
