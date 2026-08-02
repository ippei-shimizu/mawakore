import { EmptyState, Screen } from '@/components/ui';

/** 初回アイテム設置完了（PRD §7.1のゴール: 初回セッション内に1アイテム以上を飾る）。issue #9 で実装する。 */
export function FirstItemScreen() {
  return (
    <Screen>
      <EmptyState title="準備中" description="「1個目、飾れました！」がここに入ります。" />
    </Screen>
  );
}
