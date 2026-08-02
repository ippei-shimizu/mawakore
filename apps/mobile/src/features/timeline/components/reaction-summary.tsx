import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { reactedEntries, type ReactionCounts } from '../types';

export type ReactionSummaryProps = {
  reactions: ReactionCounts;
};

/**
 * 押されたリアクションスタンプを種類ごとの数と一緒に出す（PRD §6.5「種類ごとに数を表示する」）。
 *
 * 一覧では**押されたものだけ**を出す。7種類すべてを常に並べると、反応の少ない投稿ほど
 * 0が並んで見えてしまい、比較の可視化が必要以上に強くなる（PRD §6.5 運用メモ）。
 * 押す操作は投稿詳細の `ReactionPicker` に置いている。
 */
export function ReactionSummary({ reactions }: ReactionSummaryProps) {
  const entries = reactedEntries(reactions);

  // まだ誰も押していない投稿は行ごと出さない。`&&` を使うと 0 が漏れるので明示的に null を返す。
  if (entries.length === 0) {
    return null;
  }

  return (
    <View style={styles.root}>
      {entries.map((entry) => (
        <Badge key={entry.kind} color={entry.color}>
          <BadgeText>{`${entry.label} ${entry.count}`}</BadgeText>
        </Badge>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
});
