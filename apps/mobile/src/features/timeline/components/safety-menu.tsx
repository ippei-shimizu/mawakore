import { StyleSheet } from 'react-native';

import { Button, ButtonText, Card, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export type SafetyMenuProps = {
  onClose: () => void;
};

/**
 * 通報・ブロックの入り口（PRD §6.7「安全機能」。UGCアプリの審査要件で削減不可）。
 *
 * **まだ受け付けられない。** 通報後の運用フローもブロック時の相互不可視の範囲もPRD §6.7で
 * 未記述であり、送信先（Supabase）も無いため、押せる状態にすると「通報したのに何も起きない」
 * という最悪の裏切りになる。ここでは入り口の位置だけ確定させ、操作は無効にしてその旨を明示する。
 */
export function SafetyMenu({ onClose }: SafetyMenuProps) {
  return (
    <Card background="surface" depth={3} style={styles.root}>
      <Text variant="heading">この投稿について</Text>
      <Text variant="caption" color="inkMuted">
        通報とブロックは準備中です。リリースまでに使えるようにします。
      </Text>
      <Button variant="neutral" size="sm" disabled accessibilityLabel="通報する（準備中）">
        <ButtonText>通報する（準備中）</ButtonText>
      </Button>
      <Button variant="neutral" size="sm" disabled accessibilityLabel="このユーザーをブロックする（準備中）">
        <ButtonText>このユーザーをブロックする（準備中）</ButtonText>
      </Button>
      <Button variant="ghost" size="sm" onPress={onClose}>
        <ButtonText color="inkMuted">とじる</ButtonText>
      </Button>
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.sm,
    alignItems: 'flex-start',
  },
});
