import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../src/components/Button';
import Card from '../../src/components/Card';
import ProgressBar from '../../src/components/ProgressBar';
import { QUIZ_QUESTIONS } from '../../src/data/vocab';
import { addQuizResult } from '../../src/utils/storage';

export default function QuizScreen() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[currentIdx];
  const isLast = currentIdx === total - 1;

  const handleSelect = (option: string) => {
    if (selected !== null) return;
    setSelected(option);
    if (option === current.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = async () => {
    if (isLast) {
      const finalScore = score;
      setFinished(true);
      if (!saved) {
        await addQuizResult({ score: finalScore, total });
        setSaved(true);
      }
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelected(null);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setSaved(false);
  };

  if (finished) {
    const accuracy = Math.round((score / total) * 100);
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.overline}>NATIJA</Text>
          <Text style={styles.title}>Test tugadi!</Text>

          <Card style={styles.resultCard}>
            <View style={styles.trophyCircle}>
              <Ionicons name="trophy" size={48} color="#00C853" />
            </View>
            <Text testID="quiz-final-score" style={styles.finalScore}>
              {score}/{total}
            </Text>
            <Text style={styles.accuracyText}>{accuracy}% aniqlik</Text>
            <View style={{ width: '100%', marginTop: 20 }}>
              <ProgressBar value={accuracy} height={12} />
            </View>
          </Card>

          <Button
            testID="quiz-restart-button"
            title="Qayta boshlash"
            onPress={handleRestart}
            style={{ marginTop: 20 }}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const progressPct = ((currentIdx) / total) * 100;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.overline}>SAVOL {currentIdx + 1} / {total}</Text>
          <Text style={styles.scoreChip} testID="quiz-live-score">{score} to‘g‘ri</Text>
        </View>
        <View style={{ marginTop: 10, marginBottom: 24 }}>
          <ProgressBar value={progressPct} height={8} />
        </View>

        <Card style={styles.questionCard}>
          <Text style={styles.hint}>Quyidagi so‘z O‘zbekchada nima?</Text>
          <Text testID="quiz-question" style={styles.questionText}>
            {current.question}
          </Text>
        </Card>

        <View style={styles.optionsWrap}>
          {current.options.map((opt, i) => {
            const isCorrect = opt === current.correct;
            const isSelected = selected === opt;
            const showCorrect = selected !== null && isCorrect;
            const showWrong = isSelected && !isCorrect;

            let optionStyle = styles.option;
            let textStyle = styles.optionText;
            let icon = null;

            if (showCorrect) {
              optionStyle = { ...styles.option, ...styles.optionCorrect };
              textStyle = { ...styles.optionText, ...styles.optionTextCorrect };
              icon = <Ionicons name="checkmark-circle" size={22} color="#00C853" />;
            } else if (showWrong) {
              optionStyle = { ...styles.option, ...styles.optionWrong };
              textStyle = { ...styles.optionText, ...styles.optionTextWrong };
              icon = <Ionicons name="close-circle" size={22} color="#E11D48" />;
            }

            return (
              <TouchableOpacity
                key={opt}
                testID={`quiz-option-${i}`}
                style={optionStyle}
                activeOpacity={0.85}
                disabled={selected !== null}
                onPress={() => handleSelect(opt)}
              >
                <Text style={textStyle}>{opt}</Text>
                {icon}
              </TouchableOpacity>
            );
          })}
        </View>

        {selected !== null && (
          <View testID="quiz-feedback" style={styles.feedbackBox}>
            <Text style={[styles.feedbackText, {
              color: selected === current.correct ? '#00AA44' : '#E11D48',
            }]}>
              {selected === current.correct ? '✓ To‘g‘ri javob!' : `✗ Noto‘g‘ri. To‘g‘ri javob: ${current.correct}`}
            </Text>
          </View>
        )}

        <Button
          testID="quiz-next-button"
          title={isLast ? 'Natijani ko‘rish' : 'Keyingi'}
          onPress={handleNext}
          disabled={selected === null}
          style={{ marginTop: 16 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F9FC' },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overline: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 2,
  },
  scoreChip: {
    fontSize: 12,
    fontWeight: '800',
    color: '#00AA44',
    backgroundColor: '#E6FFED',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: 'hidden',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
    marginTop: 6,
  },
  questionCard: {
    marginBottom: 20,
  },
  hint: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 8,
    letterSpacing: 1,
  },
  questionText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 30,
  },
  optionsWrap: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    minHeight: 56,
  },
  optionCorrect: {
    backgroundColor: '#E6FFED',
    borderColor: '#00C853',
  },
  optionWrong: {
    backgroundColor: '#FFE4E6',
    borderColor: '#E11D48',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  optionTextCorrect: {
    color: '#00AA44',
  },
  optionTextWrong: {
    color: '#E11D48',
  },
  feedbackBox: {
    marginTop: 16,
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 15,
    fontWeight: '700',
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: 36,
    marginTop: 12,
  },
  trophyCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E6FFED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  finalScore: {
    fontSize: 48,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -1,
  },
  accuracyText: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 4,
  },
});
