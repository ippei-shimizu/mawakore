import { EmptyState, Screen, ScreenHeader } from '@/components/ui';

/** タイムライン一覧（PRD §6.2）。issue #12 で実装する。 */
export function TimelineScreen() {
  return (
    <Screen>
      <ScreenHeader title="タイムライン" />
      <EmptyState title="準備中" description="フォロー中・新着・さがすの3タブがここに入ります。" />
    </Screen>
  );
}
