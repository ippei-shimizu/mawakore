import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export type TagListProps = {
  tags: readonly string[];
};

/**
 * 投稿に付いているタグの表示（PRD §6.3）。押しても何も起きない読み取り専用の表示にしてある——
 * タグからの絞り込みは「さがす」タブの候補から行う導線に一本化していて、
 * ここを押せるようにすると、タブを跨ぐ遷移が増えて動線が2本になるため。
 */
export function TagList({ tags }: TagListProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <View style={styles.root}>
      {tags.map((tag) => (
        <Badge key={tag} color="surface">
          <BadgeText color="inkMuted">{tag}</BadgeText>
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
