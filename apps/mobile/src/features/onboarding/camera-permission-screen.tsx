import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonText, Icon, Screen, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

/**
 * カメラ権限の訴求（PRD §7.1: 権限リクエストは必要になる直前に、理由とセットで提示する）。
 *
 * **実際の権限リクエストはまだ行わない。** 見た目の作り込みと権限APIの接続は issue #9 以降。
 */
export function CameraPermissionScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.root}>
        <Icon name="camera.fill" size={72} />
        <Text variant="title" align="center">
          カメラを使いますか？
        </Text>
        <Text variant="body" color="inkMuted" align="center">
          カプセルトイを撮影して、自動で背景を切り抜くために使います。撮った瞬間にだけ使います。
        </Text>
        <Button variant="yellow" size="lg" onPress={() => router.push('/(onboarding)/first-item')}>
          <ButtonText>カメラを許可する</ButtonText>
        </Button>
        <Button variant="ghost" onPress={() => router.push('/(onboarding)/first-item')}>
          <ButtonText color="inkSubtle">あとで設定する</ButtonText>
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
