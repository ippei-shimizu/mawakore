import { EmptyState, Screen, ScreenHeader } from '@/components/ui';

/** マイページ（PRD §6.1）。issue #13 で実装する。 */
export function ProfileScreen() {
  return (
    <Screen>
      <ScreenHeader title="マイページ" />
      <EmptyState title="準備中" description="統計と公開棚のショールームがここに入ります。" />
    </Screen>
  );
}
