import { Pressable, StyleSheet } from 'react-native';

import { Card, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import type { Post } from '../types';
import { PostAuthorRow } from './post-author-row';
import { PostMedia } from './post-media';
import { PostStats } from './post-stats';
import { ReactionSummary } from './reaction-summary';
import { TagList } from './tag-list';

export type PostCardProps = {
  post: Post;
  commentCount: number;
  onPress: () => void;
};

/**
 * タイムラインに並ぶ1投稿（PRD §6.2）。カード全体が投稿詳細への入り口。
 *
 * 本文は空でも投稿できる（PRD §6.3）ため、本文が無いカードでも成立する組み方にしている。
 * 「本文なし」のような代替文言は出さない——写真やタグだけの投稿は欠けているわけではないので。
 */
export function PostCard({ post, commentCount, onPress }: PostCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${post.author.name}の投稿を開く`}
      onPress={onPress}
    >
      <Card padding="md" style={styles.card}>
        <PostAuthorRow post={post} />

        {post.body === '' ? null : (
          <Text variant="body" numberOfLines={4}>
            {post.body}
          </Text>
        )}

        <PostMedia quote={post.quote} photo={post.photo} />
        <TagList tags={post.tags} />
        <ReactionSummary reactions={post.reactions} />
        <PostStats likeCount={post.likeCount} commentCount={commentCount} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.sm,
  },
});
