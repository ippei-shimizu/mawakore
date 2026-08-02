import { StyleSheet, View, type ViewProps } from 'react-native';

import { BorderWidth, Colors, Radius, Spacing, hardShadow, type ShadowDepth, type ThemeColor } from '@/constants/theme';

export type CardProps = ViewProps & {
  /** 背景に使うトークン名。既定は `surfaceRaised`。 */
  background?: ThemeColor;
  /** 硬い影のオフセット量。`none` で影なし。 */
  depth?: ShadowDepth | 'none';
  padding?: keyof typeof Spacing | 'none';
};

/** 太い黒アウトライン＋硬い影の面。画面内のあらゆる箱の基本形。 */
export function Card({ background = 'surfaceRaised', depth = 4, padding = 'lg', style, ...rest }: CardProps) {
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: Colors[background] },
        depth === 'none' ? null : hardShadow(depth),
        padding === 'none' ? null : { padding: Spacing[padding] },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
    borderRadius: Radius.lg,
  },
});
