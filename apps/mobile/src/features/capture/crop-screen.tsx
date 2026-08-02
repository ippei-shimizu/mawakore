import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 手動トリミング（PRD §3: 切り抜き失敗時のフォールバック。必須）。issue #10 でUIを実装する。 */
export function CropScreen() {
  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="切り抜きを直す" onBack={goBack} />
      <EmptyState title="準備中" description="自動切り抜きに失敗したときの手動トリミングがここに入ります。" />
    </Screen>
  );
}
