import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** シリーズ詳細・コンプ管理（PRD §4）。issue #13 で実装する。 */
export function SeriesDetailScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="シリーズ" onBack={goBack} />
      <EmptyState title="準備中" description="コンプ進捗・単価・投資額がここに入ります。" />
    </Screen>
  );
}
