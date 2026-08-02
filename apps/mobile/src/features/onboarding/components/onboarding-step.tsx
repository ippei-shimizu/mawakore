import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

import { PageIndicator } from './page-indicator';

export type OnboardingStepProps = {
  /** 0始まりの現在位置。ページインジケータの塗り分けに使う。 */
  step: number;
  children: React.ReactNode;
};

/**
 * 3画面共通の骨格。中央に内容を積み、下端にページインジケータを置く。
 *
 * PRD §7.1 の流れは分岐のない一本道なので、画面ごとにレイアウトを変えず
 * 「主役と文言と、今どこか」だけが入れ替わる形にしている。
 */
export function OnboardingStep({ step, children }: OnboardingStepProps) {
  return (
    <View style={styles.root}>
      <View style={styles.content}>{children}</View>
      <PageIndicator current={step} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
  },
});
