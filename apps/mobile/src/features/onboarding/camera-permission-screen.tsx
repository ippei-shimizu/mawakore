import { EmptyState, Screen } from '@/components/ui';

/**
 * カメラ権限の訴求（PRD §7.1: 権限リクエストは必要になる直前に理由とセットで出す）。
 * issue #9 でUIを実装する。実際の権限リクエストは別issue。
 */
export function CameraPermissionScreen() {
  return (
    <Screen>
      <EmptyState title="準備中" description="カメラ許可の訴求画面がここに入ります。" />
    </Screen>
  );
}
