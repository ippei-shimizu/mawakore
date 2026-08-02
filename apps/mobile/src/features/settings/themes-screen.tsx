import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 着せ替えテーマ一覧（PRD §12）。issue #14 で実装する。 */
export function ThemesScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="着せ替え" onBack={goBack} />
      <EmptyState title="準備中" description="テーマの一覧とロック表示がここに入ります。" />
    </Screen>
  );
}
