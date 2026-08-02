import { EmptyState, Screen, ScreenHeader, goBack } from '@/components/ui';

/** 撮影導線（PRD §2, §3）。issue #10 でUIを実装する。実際の切り抜きはPoC後の別issue。 */
export function CaptureScreen() {
  return (
    <Screen grid={false} background="ink">
      <ScreenHeader title="とる" onBack={goBack} />
      <EmptyState title="準備中" description="カメラと連写モードのUIがここに入ります。" />
    </Screen>
  );
}
