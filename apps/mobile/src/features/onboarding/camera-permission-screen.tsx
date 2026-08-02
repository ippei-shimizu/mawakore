import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Button, ButtonText, Card, Icon, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { Emblem } from './components/emblem';
import { OnboardingStep } from './components/onboarding-step';

/** カメラアイコンを収める丸枠の直径。ロゴ枠より一回り小さくして主役の格を揃える。 */
const IconFrameSize = 108;

/**
 * カメラ権限の訴求（PRD §7.1: 権限リクエストは必要になる直前に、理由とセットで提示する）。
 *
 * **実際の権限リクエストはこの画面では行わない**（issue #9 の範囲外。UIのみ）。
 * どちらのボタンでも先へ進むのは、権限を断った時点で流れを止めると
 * 「初回セッション内に1個飾る」というゴールに届かなくなるため。拒否時の実際の挙動は別issue。
 */
export function CameraPermissionScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <OnboardingStep step={1}>
        <Emblem size={IconFrameSize} background="blue">
          <Icon name="camera.fill" size={IconFrameSize / 2} weight="heavy" />
        </Emblem>
        <Text variant="display" align="center">
          カメラを使いますか？
        </Text>
        <Text variant="body" color="inkMuted" align="center">
          カプセルトイを撮影して、自動で背景を切り抜くために使います。撮った瞬間にだけ使います。
        </Text>
        {/* 切り抜きは端末内で完結する（Design Doc: サーバー側の画像処理を持たない）。不安の芽を先に潰す。 */}
        <Card background="surface" padding="lg" depth={3} style={styles.note}>
          <Text variant="label" color="inkMuted" align="center">
            切り抜きは端末の中だけで行います。写真ライブラリを丸ごと見ることはありません。
          </Text>
        </Card>
        <Button variant="yellow" size="lg" onPress={() => router.push('/(onboarding)/first-item')}>
          <ButtonText>カメラを許可する</ButtonText>
        </Button>
        <Button variant="ghost" onPress={() => router.push('/(onboarding)/first-item')}>
          <ButtonText color="inkSubtle">あとで設定する</ButtonText>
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
