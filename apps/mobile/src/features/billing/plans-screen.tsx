import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 課金プラン（PRD §11）。issue #15 で実装する。RevenueCat連携は別issue。 */
export function PlansScreen() {
  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="プラン" onBack={goBack} />
      <EmptyState title="準備中" description="月額・年額プランの案内がここに入ります。" />
    </Screen>
  );
}
