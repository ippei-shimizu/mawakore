import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { CapsuleFigure, Card } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';
import type { CollectionItem } from '@/features/shelf/types';

import { computePitLayout } from '../layout';

/** カプセル1個の大きさ。棚ビュー（`SeriesCard`）と同じ48pxだと山にならないので少し小さくする。 */
const CAPSULE_SIZE = 44;

export type PitBinProps = {
  items: readonly CollectionItem[];
};

/**
 * アイテムが積み上がった箱（PRD §3 積み上げビュー／MRD §5.1「量の実感」）。
 *
 * 物理演算・ジャイロ連動は範囲外（issue #11）。配置は `computePitLayout` が決める静的なもので、
 * 同じアイテム集合なら常に同じ絵になる。Skia/Reanimatedを入れるのはPoC後（Design Doc §9）。
 */
export function PitBin({ items }: PitBinProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  // 箱の大きさは端末とセーフエリアで変わるので実測に頼る。
  // 同じ値での再設定は無限ループになるため、変化した時だけ更新する。
  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((current) => (current.width === width && current.height === height ? current : { width, height }));
  }, []);

  const placements = useMemo(
    () => computePitLayout(items, { width: size.width, height: size.height, itemSize: CAPSULE_SIZE }),
    [items, size.width, size.height],
  );

  return (
    <Card background="surfaceSunken" depth={5} padding="none" style={styles.bin}>
      <View
        accessibilityRole="image"
        accessibilityLabel={`積み上がったカプセルトイ ${items.length}個`}
        style={styles.inside}
        onLayout={handleLayout}
      >
        {placements.map((placement) => (
          <View key={placement.id} style={[styles.item, { left: placement.x, top: placement.y }]}>
            <CapsuleFigure color={placement.color} size={CAPSULE_SIZE} rotation={placement.rotation} />
          </View>
        ))}
        {/* 箱の底板。筐体の取り出し口まわりの見立て（PRD §13.1「筐体のメタリックな質感」）。 */}
        <View pointerEvents="none" style={styles.floor} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  bin: {
    flex: 1,
  },
  inside: {
    flex: 1,
    // はみ出したカプセルのクリップは、影を描く Card ではなく内側のこのViewで行う
    // （影を持つView自体を overflow: hidden にすると iOS では影まで切られる）。
    overflow: 'hidden',
    borderRadius: Radius.lg - BorderWidth.thick,
  },
  item: {
    position: 'absolute',
  },
  floor: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Spacing.sm,
    backgroundColor: Colors.metal,
    borderTopWidth: BorderWidth.thin,
    borderTopColor: Colors.ink,
  },
});
