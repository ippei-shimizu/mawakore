import { StyleSheet, View } from 'react-native';

import { Card, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

/**
 * 「かたむけるとジャラっと転がる」ことを伝える案内（PRD §3 看板機能／§13.1「手触り」）。
 *
 * 積み上げは説明文なしで伝わるのが強みだが、傾ける操作は画面上に手掛かりが無い。
 * ここだけは言葉で示す。動きそのものの実装はPoC後（Design Doc §9）。
 *
 * 見出しで機能を伝えつつ、本文では**まだ動かないことを断る**。
 * 「転がしてみてください」と誘うと、傾けても何も起きないことがその場で分かって
 * 嘘になる。captureのプレースホルダ表示（`camera-viewfinder`）と基準を揃えている。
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
          いまは並んでいるだけ。転がる動きはこれから入ります。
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
