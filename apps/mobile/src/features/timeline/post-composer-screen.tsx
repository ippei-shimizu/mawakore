import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 投稿作成（PRD §6.3。キーボードを開かずに投稿を完了できることがゴール）。issue #12 で実装する。 */
export function PostComposerScreen() {
  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="投稿する" onBack={goBack} />
      <EmptyState title="準備中" description="画像・キャプション・タグ・公開範囲の入力がここに入ります。" />
    </Screen>
  );
}
