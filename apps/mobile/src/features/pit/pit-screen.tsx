import { EmptyState, Screen, ScreenHeader } from '@/components/ui';

/**
 * 積み上げビュー（PRD §3 看板機能）。
 * 静的レイアウトは issue #11、物理演算・ジャイロ連動・60fps最適化はPoC後の別issue。
 */
export function PitScreen() {
  return (
    <Screen>
      <ScreenHeader title="積み上げ" />
      <EmptyState title="準備中" description="撮ったカプセルトイがここに積み上がります。" />
    </Screen>
  );
}
