import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 投稿詳細＋コメント（PRD §6.6。コメントはMVP必須）。issue #12 で実装する。 */
export function PostDetailScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="投稿" onBack={goBack} />
      <EmptyState title="準備中" description="投稿の詳細とコメントがここに入ります。" />
    </Screen>
  );
}
