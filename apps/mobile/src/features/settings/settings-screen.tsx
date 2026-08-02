import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 設定（PRD §6.1, §6.7, §12）。着せ替え・アカウント・安全機能への入口。 */
export function SettingsScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="設定" onBack={goBack} />
      <EmptyState title="準備中" description="着せ替え・アカウント・利用規約への導線がここに入ります。" />
    </Screen>
  );
}
