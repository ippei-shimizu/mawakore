import { StyleSheet, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export type PostStatsProps = {
  likeCount: number;
  commentCount: number;
};

/**
 * 一覧の投稿カードの足元に出す数（PRD §6.5「いいね｜数の表示｜表示する」）。
 *
 * 一覧では押せるようにしていない。カード全体が詳細への遷移を受けているところに
 * 小さな押下対象を重ねると誤タップが増えるためで、いいねは詳細で押す。
 *
 * 数は0でも隠さずそのまま出す。`&&` で条件描画すると 0 が文字として漏れるので、
 * テンプレート文字列に埋めて必ず `Text` の中に入れている。
 */
export function PostStats({ likeCount, commentCount }: PostStatsProps) {
  return (
    <View style={styles.root}>
      <View style={styles.stat}>
        <Icon name="heart.fill" size={13} color="inkSubtle" />
        <Text variant="caption" color="inkMuted">
          {`いいね ${likeCount}`}
        </Text>
      </View>
      <View style={styles.stat}>
        <Icon name="bubble.left.fill" size={13} color="inkSubtle" />
        <Text variant="caption" color="inkMuted">
          {`コメント ${commentCount}`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
});
