import { useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Card, EmptyState, Icon, List, Screen, ScreenHeader, Text, goBack } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { CommentComposer } from './components/comment-composer';
import { CommentItem } from './components/comment-item';
import { LikeButton } from './components/like-button';
import { PostAuthorRow } from './components/post-author-row';
import { PostMedia } from './components/post-media';
import { ReactionPicker } from './components/reaction-picker';
import { SafetyMenu } from './components/safety-menu';
import { TagList } from './components/tag-list';
import { commentsForPost, findMockPost, mockViewer } from './mock-data';
import { toggleReaction, type Post, type PostComment, type ReactionKind } from './types';

/**
 * 投稿詳細＋コメント（PRD §6.5「いいね・リアクションスタンプ」／§6.6「コメント ★MVP必須」）。
 *
 * ## このissue（#12）の範囲
 *
 * **保存されない。** いいね・スタンプ・コメントはこの画面のstateに載るだけで、
 * Supabaseへの永続化は別issue。動いて見えて実は消える、という誤解を避けるため
 * 画面上にもその旨を出している。通報・ブロック（PRD §6.7）は入り口だけ置いて操作は無効。
 *
 * ## 画面としての決定
 *
 * - コメントは削減不可（PRD §6.6）。入手場所の情報交換が成立する場なので、
 *   リアクションの下に**必ず**見える形で置き、入力欄を下端に固定する
 * - コメント一覧は `List`（仮想化）。伸びるのはコメントなので、投稿本体は
 *   `ListHeaderComponent` に載せてスクロールを1本にまとめている
 */
export function PostDetailScreen() {
  const params = useLocalSearchParams();
  const rawId = params.id;
  const postId = Array.isArray(rawId) ? rawId[0] : rawId;

  const post = postId === undefined || postId === '' ? undefined : findMockPost(postId);

  if (post === undefined) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="投稿" onBack={goBack} />
        <EmptyState
          title="投稿が見つかりません"
          description="削除されたか、公開範囲が変わった可能性があります。"
        />
      </Screen>
    );
  }

  // 別の投稿へ切り替わったら、いいね・コメントのstateも作り直す。
  return <PostDetail key={post.id} post={post} />;
}

function PostDetail({ post }: { post: Post }) {
  /** 自分が押したかどうかだけを持ち、表示する数はモックの数から導く（二重管理を避けるため）。 */
  const [liked, setLiked] = useState(false);
  const [myReaction, setMyReaction] = useState<ReactionKind | null>(null);
  const [comments, setComments] = useState<PostComment[]>(() => commentsForPost(post.id));
  const [safetyOpen, setSafetyOpen] = useState(false);

  const likeCount = post.likeCount + (liked ? 1 : 0);
  const reactions = useMemo(
    () => (myReaction === null ? post.reactions : toggleReaction(post.reactions, myReaction, true)),
    [post.reactions, myReaction],
  );

  const handleLike = useCallback(() => {
    setLiked((current) => !current);
  }, []);

  const handleReaction = useCallback((kind: ReactionKind) => {
    // 押し直しは取り消し。1投稿につき押せるのは1種類だけ（`ReactionPicker` の判断を参照）。
    setMyReaction((current) => (current === kind ? null : kind));
  }, []);

  const handleComment = useCallback(
    (body: string) => {
      setComments((current) => [
        ...current,
        {
          id: `comment-local-${current.length + 1}`,
          postId: post.id,
          author: mockViewer,
          postedAt: new Date().toISOString(),
          body,
        },
      ]);
    },
    [post.id],
  );

  const header = (
    <View style={styles.header}>
      <Card padding="md" style={styles.post}>
        <PostAuthorRow post={post} size="detail" />
        {post.body === '' ? null : <Text variant="body">{post.body}</Text>}
        <PostMedia quote={post.quote} photo={post.photo} size="detail" />
        <TagList tags={post.tags} />
      </Card>

      <View style={styles.actions}>
        <LikeButton count={likeCount} liked={liked} onPress={handleLike} />
        <ReactionPicker reactions={reactions} myReaction={myReaction} onToggle={handleReaction} />
        {/* 動いて見えるが保存はされない、という状態を画面上でも分かるようにしておく。 */}
        <Text variant="caption" color="inkSubtle">
          いいね・スタンプ・コメントはまだ保存されません（この画面での表示だけ）
        </Text>
      </View>

      {safetyOpen ? <SafetyMenu onClose={() => setSafetyOpen(false)} /> : null}

      <Text variant="heading">{`コメント ${comments.length}`}</Text>
    </View>
  );

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader
        title="投稿"
        onBack={goBack}
        trailing={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="この投稿のメニュー"
            hitSlop={Spacing.md}
            onPress={() => setSafetyOpen((current) => !current)}
          >
            <Icon name="ellipsis" size={20} color="inkMuted" />
          </Pressable>
        }
      />

      {/* 入力欄がキーボードに隠れないようにする。レイアウト目的の素のコンポーネント。 */}
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Spacing.lg}
      >
        <List
          data={comments}
          keyExtractor={(comment: PostComment) => comment.id}
          contentContainerStyle={styles.content}
          ListHeaderComponent={header}
          ListEmptyComponent={
            <Text variant="body" color="inkMuted">
              まだコメントはありません。最初のひとことをどうぞ。
            </Text>
          }
          renderItem={({ item: comment }) => <CommentItem comment={comment} />}
        />

        <CommentComposer onSubmit={handleComment} />
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  header: {
    gap: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  post: {
    gap: Spacing.sm,
  },
  actions: {
    gap: Spacing.sm,
  },
});
