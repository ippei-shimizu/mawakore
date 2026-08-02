import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Button, ButtonText, CapsuleFigure, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { CapsuleScatter } from './components/capsule-scatter';
import { Emblem } from './components/emblem';
import { OnboardingStep } from './components/onboarding-step';

/** ロゴ枠の直径。散らばった背景のカプセルより明確に大きくして主役に見せる。 */
const LogoSize = 132;

/**
 * ようこそ画面（PRD §7）。
 *
 * 会員登録を挟まず「まず1個飾る」へ送り出すのが役目なので、進める導線は
 * 「はじめる」1本だけにしている（PRD §7.1: 登録前に1個飾れる状態を作り離脱を防ぐ）。
 */
export function WelcomeScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <CapsuleScatter />
      <OnboardingStep step={0}>
        <Emblem size={LogoSize}>
          <CapsuleFigure color="coral" size={LogoSize / 2} rotation={-8} />
        </Emblem>
        <Text variant="display" align="center">
          まわコレへようこそ
        </Text>
        <Text variant="body" color="inkMuted" align="center" style={styles.lead}>
          カプセルトイを撮るだけで、自動で切り抜いて集められる。飾って、みんなに見せよう。
        </Text>
        <Button variant="coral" size="lg" onPress={() => router.push('/(onboarding)/camera')}>
          <ButtonText>はじめる</ButtonText>
        </Button>
      </OnboardingStep>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    // 背景に散らばるカプセルの上に載るので、行幅を詰めて読みやすさを優先する。
    paddingHorizontal: Spacing.md,
  },
});
