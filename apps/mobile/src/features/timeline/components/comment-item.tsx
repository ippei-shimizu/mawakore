import { StyleSheet, View } from 'react-native';

import { Avatar, Card, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { relativeTime, type PostComment } from '../types';

export type CommentItemProps = {
  comment: PostComment;
};

/**
 * コメント1件（PRD §6.6 ★MVP必須）。
 *
 * 「これどこで売ってた？」のような**入手場所の情報交換**が主用途なので、装飾を足さず
 * 本文が読みやすいことだけを優先する。返信のスレッド化はPRDに無いのでフラットに並べる。
 */
export function CommentItem({ comment }: CommentItemProps) {
  return (
    <Card padding="md" depth={3} background="surface">
      <View style={styles.header}>
        <Avatar name={comment.author.name} color={comment.author.accent} size={24} />
        <Text variant="label" numberOfLines={1} style={styles.name}>
          {comment.author.name}
        </Text>
        <Text variant="caption" color="inkSubtle">
          {relativeTime(comment.postedAt)}
        </Text>
      </View>
      <Text variant="body">{comment.body}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  name: {
    flex: 1,
  },
});
