import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/**
 * 棚の作成・設定（PRD §5, §6.4, §11.2）。
 *
 * 棚名と公開設定を扱う。公開に切り替えた時点で「タイムラインで知らせますか？」を尋ねる
 * のもここ（PRD §6.4）——公開設定は棚ごとなので、シリーズ詳細からは切り替えられない。
 * 中身の実装は別issue。
 */
export function ShelfSettingsScreen() {
  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="棚の設定" onBack={goBack} />
      <EmptyState title="準備中" description="棚名・公開設定と、公開時の告知の確認がここに入ります。" />
    </Screen>
  );
}
