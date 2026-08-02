import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { AccentColors, BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import { reactionEntries, type ReactionCounts, type ReactionKind } from '../types';

export type ReactionPickerProps = {
  reactions: ReactionCounts;
  /** 自分が押している種類。1投稿につき1つだけ押せる。 */
  myReaction: ReactionKind | null;
  onToggle: (kind: ReactionKind) => void;
};

/**
 * リアクションスタンプを押す場所（PRD §6.5）。
 *
 * 投稿詳細では**7種類すべてを数と一緒に並べる**（PRD §6.5「種類ごとに数を表示する」）。
 * 一覧と違って場所に余裕があり、どんな語彙で反応できるのかを知ってもらう役目もあるため、
 * まだ押されていない0のものも隠さない。
 *
 * 1投稿につき自分が押せるのは1種類だけにしている。複数押せると「質的な反応」という
 * 役割分担（PRD §6.5）が薄まり、いいねとの違いが無くなるため。押し直しで取り消せる。
 */
export function ReactionPicker({ reactions, myReaction, onToggle }: ReactionPickerProps) {
  return (
    <View style={styles.root}>
      {reactionEntries(reactions).map((entry) => {
        const isMine = entry.kind === myReaction;

        return (
          <Pressable
            key={entry.kind}
            accessibilityRole="button"
            accessibilityState={{ selected: isMine }}
            accessibilityLabel={`${entry.label} ${entry.count}`}
            onPress={() => onToggle(entry.kind)}
            style={[
              styles.chip,
              // 押した種類だけ原色で塗る。押していないものは筐体の地の色に留める。
              isMine ? { backgroundColor: AccentColors[entry.color], borderWidth: BorderWidth.thick } : null,
            ]}
          >
            <Text variant="label" color={isMine ? 'ink' : 'inkMuted'}>
              {`${entry.label} ${entry.count}`}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  chip: {
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
  },
});
