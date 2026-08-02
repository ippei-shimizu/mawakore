import { StyleSheet, View } from 'react-native';

import { BorderWidth, Colors, Radius, type AccentColor } from '@/constants/theme';

export type ProgressBarProps = {
  /** 0〜1 に丸めて表示する。 */
  value: number;
  color?: AccentColor;
  height?: number;
  accessibilityLabel?: string;
};

/** コンプ進捗（PRD §4）の帯。 */
export function ProgressBar({ value, color = 'green', height = 14, accessibilityLabel }: ProgressBarProps) {
  const ratio = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100) }}
      style={[styles.track, { height }]}
    >
      <View style={[styles.fill, { width: `${ratio * 100}%`, backgroundColor: Colors[color] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: Colors.surfaceSunken,
    borderWidth: BorderWidth.thin,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
