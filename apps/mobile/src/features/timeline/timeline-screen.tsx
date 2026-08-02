import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonIcon, EmptyState, Icon, List, Screen, ScreenHeader, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { PostCard } from './components/post-card';
import { TagPicker } from './components/tag-picker';
import { TimelineTabs } from './components/timeline-tabs';
import { commentsForPost, mockPosts } from './mock-data';
import { popularTags, timelineTabLabel, visiblePosts, type Post, type TimelineTab } from './types';

/**
 * タイムライン一覧（PRD §6.2）。
 *
 * ## このissue（#12）の範囲
 *
 * **UIとモックデータだけ。** 投稿・いいね・リアクション・コメントの永続化（Supabase RPC）は別issue。
 * 押した結果はこの画面の中に留まり、アプリを閉じると消える。
 *
 * **タイムライン内のネイティブ広告（PRD §11.1 で許容されている唯一の投稿枠）はまだ入れない。**
 * 広告SDKの導入とセットで判断する必要があるため。入れる場合も
 * 「投稿カードと同じ意匠に統一」が条件になる。
 *
 * ## 画面としての決定
 *
 * - 3タブとも同格に並べる（PRD §6.2）。「新着」「さがす」はフォロワーゼロのユーザーが
 *   発見される経路そのものなので、フォロー中の付属物にしない
 * - 一覧は `List`（仮想化）で描く。投稿は無限に増えるため
 *   （react-native-skills: list-performance-virtualize）
 * - さがすタブはタグ検索（PRD §6.2）。自由入力ではなく、実際に付いているタグの候補から選ぶ
 */
export function TimelineScreen() {
  const [tab, setTab] = useState<TimelineTab>('following');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const tags = useMemo(() => popularTags(mockPosts), []);
  const posts = useMemo(() => visiblePosts(tab, mockPosts, selectedTag), [tab, selectedTag]);

  const handleChangeTab = useCallback((next: TimelineTab) => {
    setTab(next);
    // タブを離れたら絞り込みは捨てる。戻ってきたときに前の絞り込みが残っていると、
    // 投稿が少ないのか絞られているのか分からなくなるため。
    setSelectedTag(null);
  }, []);

  const handleToggleTag = useCallback((tag: string) => {
    // 絞り込みは1つだけ。同じタグをもう一度押すと解除する。
    setSelectedTag((current) => (current === tag ? null : tag));
  }, []);

  return (
    <Screen>
      <ScreenHeader
        title="タイムライン"
        trailing={
          <Button
            variant="coral"
            size="sm"
            accessibilityLabel="投稿する"
            onPress={() => router.push('/post/new')}
          >
            <ButtonIcon>
              <Icon name="square.and.pencil" size={14} />
            </ButtonIcon>
          </Button>
        }
      />

      <TimelineTabs value={tab} onChange={handleChangeTab} />

      <List
        data={posts}
        keyExtractor={(post: Post) => post.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          tab === 'search' ? (
            <View style={styles.search}>
              <Text variant="label" color="inkMuted">
                タグでさがす
              </Text>
              <TagPicker
                tags={tags}
                selected={selectedTag === null ? [] : [selectedTag]}
                onToggle={handleToggleTag}
              />
            </View>
          ) : null
        }
        ListEmptyComponent={<TimelineEmptyState tab={tab} hasTagFilter={selectedTag !== null} />}
        renderItem={({ item: post }) => (
          <PostCard
            post={post}
            commentCount={commentsForPost(post.id).length}
            onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
          />
        )}
      />
    </Screen>
  );
}

/** 空のときの案内。タブごとに次の一手が違うので文言を分ける。 */
function TimelineEmptyState({ tab, hasTagFilter }: { tab: TimelineTab; hasTagFilter: boolean }) {
  if (tab === 'following') {
    return (
      <EmptyState
        title="まだフォロー中の投稿はありません"
        description="「新着」や「さがす」から、気になる人を見つけてみましょう。"
      />
    );
  }

  if (hasTagFilter) {
    return <EmptyState title="このタグの投稿はまだありません" description="別のタグを選んでみましょう。" />;
  }

  return (
    <EmptyState
      title={`${timelineTabLabel(tab)}の投稿はまだありません`}
      description="最初の1件になってみませんか。"
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  search: {
    gap: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
});
