import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonText, CapsuleFigure, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { useOnboardingStore } from './store';

/** 初回アイテム設置完了（PRD §7.1のゴール: 初回セッション内に1アイテム以上を飾る）。 */
export function FirstItemScreen() {
  const complete = useOnboardingStore((state) => state.complete);

  function finish() {
    complete();
    router.replace('/(tabs)/pit');
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.root}>
        <CapsuleFigure color="green" size={110} rotation={-8} />
        <Text variant="title" align="center">
          1個目、飾れました！
        </Text>
        <Text variant="body" color="inkMuted" align="center">
          これでコレクションのはじまり。撮るたびに、ここに積み上がっていきます。
        </Text>
        <Button variant="coral" size="lg" onPress={finish}>
          <ButtonText>つづける</ButtonText>
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
});
