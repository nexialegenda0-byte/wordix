# English Learning App - PRD

## Overview
Mobile-first Expo (React Native) app for Uzbek speakers to learn English vocabulary.
- **No authentication, no backend** — fully local (AsyncStorage).
- Platform: Expo SDK 54, Expo Router (file-based), React Native 0.81.

## Key Features
- **Home** screen with daily streak badge, learned-words count, last quiz score, and "Boshlash" CTA.
- **Lessons** screen with 10 vocabulary cards (EN word, UZ translation, example sentence). TTS pronunciation via `expo-speech`. "O'rganildi" persists learned words.
- **Quiz** screen: 10 hardcoded MCQ (4 options), immediate correct/incorrect feedback (colors + icons), progress bar, final score screen with accuracy %, saves each attempt.
- **Progress** screen: learned-words %, overall quiz accuracy %, quizzes taken, daily streak — all with progress bars.
- **Bottom Tab Navigation** (Bosh / Darslar / Test / Natija).

## Design
- Modern light UI with cobalt blue (`#0047FF`) + emerald green (`#00C853`) accents.
- Reusable components: `Card`, `Button`, `ProgressBar` (React Native StyleSheet).
- 3D hero illustrations on Home and Progress screens.

## Data Model (AsyncStorage)
- `learnedWords`: string[] — list of English words marked as learned
- `quizResults`: `{ score, total, date }[]` — all quiz attempts
- `streakData`: `{ count, lastDate }` — daily streak tracking

## Smart Enhancement
Daily streak system drives habit formation and retention; encourages daily app opens (core learning engagement metric).

## Files
- `app/_layout.tsx`, `app/(tabs)/_layout.tsx` — navigation
- `app/(tabs)/{index,lessons,quiz,progress}.tsx` — screens
- `src/components/{Card,Button,ProgressBar}.tsx`
- `src/data/vocab.js`, `src/utils/storage.js`
