import { EmptyState, Screen } from '@/components/ui';

/** ようこそ画面（PRD §7）。issue #9 で実装する。 */
export function WelcomeScreen() {
  return (
    <Screen>
      <EmptyState title="準備中" description="ようこそ画面がここに入ります。" />
    </Screen>
  );
}
