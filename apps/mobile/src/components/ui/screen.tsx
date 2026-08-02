import { useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Colors, GridSize, type ThemeColor } from '@/constants/theme';

export type ScreenProps = ViewProps & {
  /** 方眼グリッドを敷くか。既定は敷く。 */
  grid?: boolean;
  background?: ThemeColor;
  /**
   * セーフエリアを確保する辺。
   *
   * 既定は `['top']`——タブ配下の画面ではネイティブタブバーが下端の
   * ホームインジケータ領域をすでに覆っており、`bottom`を足すと二重に空く。
   * タブの外の画面（スタック・モーダル）は提示のされ方に応じて明示的に渡すこと:
   * フルスクリーンのスタックなら `['top', 'bottom']`、
   * iOSのシート表示（`presentation: 'modal'`）は上端がステータスバーに掛からないため `['bottom']`。
   */
  edges?: readonly Edge[];
};

const DEFAULT_EDGES: readonly Edge[] = ['top'];

/** 全画面共通の地。ソフトクリーム地＋方眼グリッド（mockups の確定方向性）。 */
export function Screen({
  grid = true,
  background = 'background',
  edges = DEFAULT_EDGES,
  style,
  children,
  ...rest
}: ScreenProps) {
  return (
    <View style={[styles.root, { backgroundColor: Colors[background] }]} {...rest}>
      {grid ? <GridBackground /> : null}
      <SafeAreaView edges={edges} style={[styles.safe, style]}>
        {children}
      </SafeAreaView>
    </View>
  );
}

/**
 * 方眼の罫線。画面地の「ノート感」を出す装飾で、操作対象ではない。
 * SVGを足さずに済ませるため細いViewを並べる。静的なので再レンダリングは起きない。
 */
function GridBackground() {
  const { width, height } = useWindowDimensions();

  const lines = useMemo(() => {
    const columns = Array.from({ length: Math.ceil(width / GridSize) }, (_, i) => i * GridSize);
    const rows = Array.from({ length: Math.ceil(height / GridSize) }, (_, i) => i * GridSize);
    return { columns, rows };
  }, [width, height]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {lines.columns.map((left) => (
        <View key={`c-${left}`} style={[styles.gridLine, styles.gridColumn, { left }]} />
      ))}
      {lines.rows.map((top) => (
        <View key={`r-${top}`} style={[styles.gridLine, styles.gridRow, { top }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: Colors.backgroundGrid,
  },
  gridColumn: {
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  gridRow: {
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
});
