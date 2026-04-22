import React from 'react';
import { View, StyleSheet } from 'react-native';

interface ProgressBarProps {
  value: number; // 0 to 100
  height?: number;
  testID?: string;
}

export default function ProgressBar({ value, height = 10, testID }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <View testID={testID} style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View
        style={[
          styles.fill,
          { width: `${clamped}%`, borderRadius: height / 2 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    backgroundColor: '#0047FF',
  },
});
