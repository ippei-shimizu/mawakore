import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Badge, BadgeText, Button, ButtonText, CapsuleFigure, Card, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { Emblem } from './components/emblem';
import { OnboardingStep } from './components/onboarding-step';
import { useOnboardingStore } from './store';

/** 飾れたカプセルトイを収める丸枠の直径。 */
const FigureFrameSize = 132;

/**
 * 初回アイテム設置完了（PRD §7.1のゴール: 初回セッション内に1アイテム以上を飾る）。
 *
 * ここを踏んで初めてオンボーディングを完了扱いにする。到達＝ゴール達成なので、
 * 「つづける」以外の出口は置かない。
 */
export function FirstItemScreen() {
  const complete = useOnboardingStore((state) => state.complete);

  function finish() {
    complete();
    router.replace('/(tabs)/pit');
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <OnboardingStep step={2}>
        <Emblem size={FigureFrameSize} background="green">
          <CapsuleFigure color="yellow" size={FigureFrameSize / 2} rotation={-8} />
        </Emblem>
        <Badge color="coral">
          <BadgeText>コレクション 1個目</BadgeText>
        </Badge>
        <Text variant="display" align="center">
          1個目、飾れました！
        </Text>
        <Text variant="body" color="inkMuted" align="center">
          これでコレクションのはじまり。撮るたびに、ここに積み上がっていきます。
        </Text>
        {/* 看板機能その2（傾けると転がる）へ期待を繋いでから積み上げビューへ送り出す。
            ただし物理演算はPoC未着手（Design Doc §9）なので、いま試せるとは書かない。 */}
        <Card background="surface" padding="lg" depth={3} style={styles.note}>
          <Text variant="label" color="inkMuted" align="center">
            集めたカプセルトイは、積み上げの画面にたまっていきます。
          </Text>
        </Card>
        <Button variant="coral" size="lg" onPress={finish}>
          <ButtonText>つづける</ButtonText>
        </Button>
      </OnboardingStep>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: {
    alignSelf: 'stretch',
    marginTop: Spacing.xs,
  },
});
