import { StyleSheet, View } from 'react-native';

import { Avatar, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { relativeTime, visibilityIcon, visibilityLabel, type Post } from '../types';

export type PostAuthorRowProps = {
  post: Post;
  size?: 'card' | 'detail';
};

/**
 * 投稿の一行目。投稿者・経過時間・公開範囲。
 *
 * 公開範囲をここに出すのは、自分の投稿がどこまで見えているかを常に確認できるようにするため
 * （PRD §6.1「公開範囲の優先ルール ★事故防止のため厳守」）。アイコンだけにせず文字も添える。
 */
export function PostAuthorRow({ post, size = 'card' }: PostAuthorRowProps) {
  const isDetail = size === 'detail';

  return (
    <View style={styles.root}>
      <Avatar name={post.author.name} color={post.author.accent} size={isDetail ? 40 : 32} />
      <View style={styles.names}>
        <Text variant={isDetail ? 'heading' : 'label'} numberOfLines={1}>
          {post.author.name}
        </Text>
        <View style={styles.meta}>
          <Text variant="caption" color="inkSubtle">
            {relativeTime(post.postedAt)}
          </Text>
          <Icon name={visibilityIcon(post.visibility)} size={10} color="inkSubtle" />
          <Text variant="caption" color="inkSubtle">
            {visibilityLabel(post.visibility)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  names: {
    flex: 1,
    gap: Spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
});
