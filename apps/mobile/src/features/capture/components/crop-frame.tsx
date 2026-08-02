import { StyleSheet, View, type DimensionValue } from 'react-native';

import { Card, CapsuleFigure, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing, type AccentColor } from '@/constants/theme';

import { cropInsetRatio, type CropFit } from '../types';

export type CropFrameProps = {
  fit: CropFit;
  /** 枠の中に見えるアイテムの色。切り抜き写真が入るまでのプレースホルダ。 */
  color: AccentColor;
};

/**
 * 手動トリミングの枠（PRD §3: 切り抜き失敗時のフォールバック。**必須**）。
 *
 * **ハンドルのドラッグはまだ効かない。** 実際のトリミングは撮った実画像と
 * ネイティブの切り出しが揃って初めて意味を持ち、どちらもこのissueの範囲外
 * （`apps/mobile/modules/background-removal/README.md`）。ここで確定させるのは、
 * 「どこを残すかを枠で示す」という画面の骨格と、やり直し・確定の位置。
 *
 * 枠の外を暗く落としているのは、残る範囲がひと目で分かるようにするため。
 * 暗い地の上に文字を置くので `inkInverse` を明示する。
 */
export function CropFrame({ fit, color }: CropFrameProps) {
  const inset: DimensionValue = `${cropInsetRatio(fit) * 100}%` as `${number}%`;

  return (
    <Card background="ink" depth={5} padding="none" style={styles.root}>
      <View style={styles.subject}>
        <CapsuleFigure color={color} size={CAPSULE_SIZE} rotation={-6} />
      </View>

      <View style={[styles.frame, { top: inset, bottom: inset, left: inset, right: inset }]}>
        <View style={[styles.thirdLine, styles.thirdRow, styles.thirdRowFirst]} pointerEvents="none" />
        <View style={[styles.thirdLine, styles.thirdRow, styles.thirdRowSecond]} pointerEvents="none" />
        <View style={[styles.thirdLine, styles.thirdColumn, styles.thirdColumnFirst]} pointerEvents="none" />
        <View style={[styles.thirdLine, styles.thirdColumn, styles.thirdColumnSecond]} pointerEvents="none" />

        <View style={[styles.handle, styles.handleTopLeft]} />
        <View style={[styles.handle, styles.handleTopRight]} />
        <View style={[styles.handle, styles.handleBottomLeft]} />
        <View style={[styles.handle, styles.handleBottomRight]} />
      </View>

      <View style={styles.caption}>
        <Text variant="caption" color="metal" align="center">
          枠のドラッグは未接続（見た目を確認するためのプレースホルダ）
        </Text>
      </View>
    </Card>
  );
}

const CAPSULE_SIZE = Spacing.xxxl * 2;
const HANDLE_SIZE = Spacing.xl;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subject: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    position: 'absolute',
    borderWidth: BorderWidth.thick,
    borderColor: Colors.inkInverse,
    borderRadius: Radius.sm,
  },
  thirdLine: {
    position: 'absolute',
    backgroundColor: Colors.inkInverse,
    opacity: 0.35,
  },
  thirdRow: {
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
  thirdRowFirst: {
    top: '33%',
  },
  thirdRowSecond: {
    top: '66%',
  },
  thirdColumn: {
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  thirdColumnFirst: {
    left: '33%',
  },
  thirdColumnSecond: {
    left: '66%',
  },
  handle: {
    position: 'absolute',
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    backgroundColor: Colors.yellow,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.sm,
  },
  handleTopLeft: {
    top: -HANDLE_SIZE / 2,
    left: -HANDLE_SIZE / 2,
  },
  handleTopRight: {
    top: -HANDLE_SIZE / 2,
    right: -HANDLE_SIZE / 2,
  },
  handleBottomLeft: {
    bottom: -HANDLE_SIZE / 2,
    left: -HANDLE_SIZE / 2,
  },
  handleBottomRight: {
    bottom: -HANDLE_SIZE / 2,
    right: -HANDLE_SIZE / 2,
  },
  caption: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: Spacing.md,
  },
});
