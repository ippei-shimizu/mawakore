import { StyleSheet, View, type DimensionValue } from 'react-native';

import { CapsuleFigure } from '@/components/ui';
import { type AccentColor } from '@/constants/theme';

type Placement = {
  color: AccentColor;
  /** カプセルの直径。奥行きを出すため大小を混ぜる。 */
  size: number;
  top: DimensionValue;
  left: DimensionValue;
  rotation: number;
};

/**
 * 散らばりの座標。端末の画面比に左右されないよう割合で置く。
 * 中央に主役（ロゴ・見出し・ボタン）が来るため、上端と下端に寄せて中央帯は空けている。
 */
const placements: readonly Placement[] = [
  { color: 'coral', size: 56, top: '-2%', left: '4%', rotation: -12 },
  { color: 'blue', size: 46, top: '1%', left: '34%', rotation: 10 },
  { color: 'green', size: 52, top: '4%', left: '64%', rotation: 18 },
  { color: 'pink', size: 40, top: '-1%', left: '86%', rotation: -8 },
  { color: 'yellow', size: 42, top: '12%', left: '-3%', rotation: 6 },
  { color: 'violet', size: 54, top: '14%', left: '18%', rotation: -16 },
  { color: 'coral', size: 34, top: '11%', left: '50%', rotation: 20 },
  { color: 'blue', size: 44, top: '19%', left: '78%', rotation: -10 },
  { color: 'green', size: 36, top: '24%', left: '8%', rotation: 14 },
  { color: 'yellow', size: 30, top: '23%', left: '40%', rotation: -9 },
  { color: 'pink', size: 28, top: '27%', left: '90%', rotation: -15 },
  { color: 'violet', size: 32, top: '78%', left: '-2%', rotation: 12 },
  { color: 'coral', size: 26, top: '84%', left: '30%', rotation: -7 },
  { color: 'green', size: 38, top: '80%', left: '82%', rotation: 16 },
  { color: 'blue', size: 30, top: '89%', left: '60%', rotation: -13 },
];

/**
 * 背景一面に散らばるカプセルトイ。ようこそ画面の地の見立て。
 *
 * 装飾専用なのでタップも読み上げも通さない（主役はロゴと「はじめる」）。
 */
export function CapsuleScatter() {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      {placements.map((placement, index) => (
        <View key={index} style={[styles.item, { top: placement.top, left: placement.left }]}>
          <CapsuleFigure color={placement.color} size={placement.size} rotation={placement.rotation} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    position: 'absolute',
  },
});
