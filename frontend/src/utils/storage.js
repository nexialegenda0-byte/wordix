import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  LEARNED: 'learnedWords',
  QUIZ: 'quizResults',
  STREAK: 'streakData',
};

// Learned words
export const getLearnedWords = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.LEARNED);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const addLearnedWord = async (word) => {
  try {
    const current = await getLearnedWords();
    if (!current.includes(word)) {
      const updated = [...current, word];
      await AsyncStorage.setItem(KEYS.LEARNED, JSON.stringify(updated));
      return updated;
    }
    return current;
  } catch (e) {
    console.warn('addLearnedWord failed:', e);
    return await getLearnedWords();
  }
};

// Quiz results
export const getQuizResults = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.QUIZ);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const addQuizResult = async (result) => {
  const current = await getQuizResults();
  const updated = [...current, { ...result, date: new Date().toISOString() }];
  await AsyncStorage.setItem(KEYS.QUIZ, JSON.stringify(updated));
  return updated;
};

// Streak tracking
export const getStreak = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.STREAK);
    return raw ? JSON.parse(raw) : { count: 0, lastDate: null };
  } catch {
    return { count: 0, lastDate: null };
  }
};

export const updateStreak = async () => {
  const today = new Date().toDateString();
  const data = await getStreak();
  if (data.lastDate === today) return data;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();

  let newCount;
  if (data.lastDate === yesterdayStr) {
    newCount = data.count + 1;
  } else {
    newCount = 1;
  }
  const updated = { count: newCount, lastDate: today };
  await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(updated));
  return updated;
};

export const clearAll = async () => {
  await AsyncStorage.multiRemove([KEYS.LEARNED, KEYS.QUIZ, KEYS.STREAK]);
};
