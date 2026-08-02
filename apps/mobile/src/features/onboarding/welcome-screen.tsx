import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonText, CapsuleFigure, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

/**
 * ようこそ画面（PRD §7）。
 * 見た目の作り込みは issue #9。ここでは3画面を通しで踏めるところまでを置いている。
 */
export function WelcomeScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.root}>
        <CapsuleFigure color="coral" size={120} />
        <Text variant="display" align="center">
          まわコレへようこそ
        </Text>
        <Text variant="body" color="inkMuted" align="center">
          カプセルトイを撮るだけで、自動で切り抜いて集められる。飾って、みんなに見せよう。
        </Text>
        <Button variant="coral" size="lg" onPress={() => router.push('/(onboarding)/camera')}>
          <ButtonText>はじめる</ButtonText>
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
