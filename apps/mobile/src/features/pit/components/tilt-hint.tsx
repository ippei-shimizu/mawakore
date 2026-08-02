import { StyleSheet, View } from 'react-native';

import { Card, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

/**
 * 「かたむけるとジャラっと転がる」ことを伝える案内（PRD §3 看板機能／§13.1「手触り」）。
 *
 * 積み上げは説明文なしで伝わるのが強みだが、傾ける操作は画面上に手掛かりが無い。
 * ここだけは言葉で示す。動きそのものの実装はPoC後（Design Doc §9）。
 */
export function TiltHint() {
  return (
    <Card background="yellow" depth={3} padding="md" style={styles.root}>
      <View style={styles.icon}>
        <Icon name="gyroscope" size={22} />
      </View>
      <View style={styles.body}>
        <Text variant="heading">かたむけると、ジャラっと転がる</Text>
        <Text variant="caption" color="inkMuted">
          端末をかたむけて、集めたカプセルトイを転がしてみてください。
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: Spacing.xs,
  },
});
