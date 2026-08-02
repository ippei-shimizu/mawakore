import { StyleSheet, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

/** オンボーディングの画面数（PRD §7: ようこそ → カメラ許可 → 1個目を飾れた）。 */
export const OnboardingStepCount = 3;

export type PageIndicatorProps = {
  /** 0始まりの現在位置。 */
  current: number;
  total?: number;
};

/**
 * 「あと何画面で終わるか」を示す点。
 *
 * PRD §7.1 は会員登録を後回しにしてでも初回セッション内に1個飾らせることをゴールにしている。
 * 終わりが見えないと途中離脱の理由になるため、3画面すべてに同じ位置で出す。
 */
export function PageIndicator({ current, total = OnboardingStepCount }: PageIndicatorProps) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={`全${total}ステップ中 ${current + 1}ステップ目`}
      style={styles.root}
    >
      {Array.from({ length: total }, (_, index) => (
        <View
          key={index}
          testID="page-indicator-dot"
          style={[styles.dot, index === current ? styles.dotCurrent : null]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs + 2,
  },
  dot: {
    width: Spacing.sm,
    height: Spacing.sm,
    borderRadius: Radius.pill,
    // 未到達の点は薄い金属色。透明度ではなくトークンの色で差をつける（着せ替えで色ごと差し替わるため）。
    backgroundColor: Colors.metalDark,
  },
  dotCurrent: {
    width: Spacing.xl,
    backgroundColor: Colors.ink,
  },
});
