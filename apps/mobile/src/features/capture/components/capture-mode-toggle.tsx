import { StyleSheet } from 'react-native';

import { SegmentedTabs, type SegmentedTabItem } from '@/components/ui';

import type { CaptureMode } from '../types';

export type CaptureModeToggleProps = {
  mode: CaptureMode;
  onChange: (mode: CaptureMode) => void;
};

/**
 * 撮り方の切り替え（PRD §2.2「一括登録」）。
 *
 * 連写は採用済みの一括登録手段で、カプセルトイは一度に大量に増えるため
 * 「1枚ずつ」と同格に置く。撮る前に選べる位置に出すのは、連写に入るために
 * 別画面へ行かせないため（棚を開いたまま撮り続けられるのが連写の要件）。
 */
const MODES: readonly SegmentedTabItem<CaptureMode>[] = [
  {
    value: 'single',
    label: '1枚ずつ',
    icon: 'camera.fill',
    hint: '撮るたびに切り抜き結果を確認します',
  },
  {
    value: 'burst',
    label: '連写',
    icon: 'square.stack.3d.up.fill',
    hint: '確認をはさまず撮り続けます',
  },
];

export function CaptureModeToggle({ mode, onChange }: CaptureModeToggleProps) {
  return (
    <SegmentedTabs items={MODES} value={mode} onChange={onChange} accessibilityLabel="撮り方" style={styles.root} />
  );
}

const styles = StyleSheet.create({
  root: {
    // 2択なので画面幅いっぱいに伸ばさず、中央に置く。
    alignSelf: 'center',
  },
});
